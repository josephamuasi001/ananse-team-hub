/**
 * Meeting rooms: Socket.IO signalling for WebRTC video calls.
 *
 * Audio and video go directly between browsers (a "mesh": everyone connects to everyone,
 * fine for a team of five). This server only:
 *  - checks who you are (same JWT as the API),
 *  - tells each person who else is in the room,
 *  - relays the WebRTC offer/answer/ICE messages between two people,
 *  - shares mic/camera/hand/screen-share state, chat, reactions and "recording" notices,
 *  - keeps track of the host (whoever opened the room) and co-hosts, who can mute others.
 */
import type { Server as HttpServer } from "node:http";
import { randomUUID } from "node:crypto";
import jwt from "jsonwebtoken";
import { Server, type Socket } from "socket.io";
import { config } from "../config";
import { Member, User } from "../models";
import { getIceServers } from "./ice";

export const MAX_PEOPLE = 12;
/**
 * The meeting protocol the browser must speak. Bump it when the client has to understand new
 * server messages (e.g. "force-mute"): an older page that was left open is asked to refresh,
 * because it would silently ignore them (a "muted" person who can still be heard).
 */
export const PROTOCOL = 3;
/** How long someone removed from a meeting has to wait before joining it again. */
const REMOVED_MS = 10 * 60_000;
const ROOM_ID = /^[a-z0-9-]{1,40}$/;
const REACTIONS = ["👍", "👏", "😂", "❤️", "🎉", "😮"];

export interface MediaState { mic: boolean; cam: boolean; hand: boolean; sharing: boolean }
export interface Participant extends MediaState { id: string; name: string; member: string; initials: string; joinedAt: number }
export interface ChatMessage { id: string; from: string; name: string; member: string; text: string; at: number }
interface Room { people: Map<string, Participant>; chat: ChatMessage[]; recorders: Set<string>; host: string; cohosts: Set<string>;
  /** The team member who owns the host role: they get it back if they drop out and rejoin (e.g. after a reconnect). */
  owner: string;
  /** Whose video everyone sees big (set by the host or a co-host), or "". */
  spotlight: string;
  /** People removed by the host: their account (or guest name) → when they may join again. */
  removed: Map<string, number> }

/** Who runs the room: the host and the co-hosts they picked. Both can mute others; only the host can pick co-hosts. */
export const rolesOf = (r: Room) => ({ host: r.host, cohosts: [...r.cohosts], spotlight: r.spotlight });
export const canMute = (r: Room, id: string) => r.host === id || r.cohosts.has(id);

/** Can `by` act on `target` (mute, stop video, remove)? Host or co-host, never yourself, and co-hosts can't act on the host. */
export const canActOn = (r: Room, by: string, target: string) => canMute(r, by) && by !== target && r.people.has(target) && (target !== r.host || r.host === by);
/** The key a removal is remembered by: the account, or the guest's name. */
export const personKey = (u: { member: string; name: string }) => u.member || "guest:" + u.name.toLowerCase();

/**
 * The next host when the host leaves: the longest-present co-host, else the longest-present
 * team member, else the longest-present guest.
 */
export function nextHost(r: Room): string {
  const byTime = [...r.people.values()].sort((a, b) => a.joinedAt - b.joinedAt);
  return (byTime.find(p => r.cohosts.has(p.id)) ?? byTime.find(p => p.member) ?? byTime[0])?.id ?? "";
}

const rooms = new Map<string, Room>();

/** Who is in which meeting right now (for the Meetings page). */
export function roomsSummary() {
  return [...rooms.entries()].map(([room, r]) => ({
    room,
    people: [...r.people.values()].map(p => ({ name: p.name, member: p.member })),
    recording: r.recorders.size > 0,
  }));
}


const bool = (v: unknown, fallback: boolean) => (typeof v === "boolean" ? v : fallback);
const media = (x: unknown, prev?: MediaState): MediaState => {
  const o = (x && typeof x === "object" ? x : {}) as Record<string, unknown>;
  return {
    mic: bool(o.mic, prev?.mic ?? false),
    cam: bool(o.cam, prev?.cam ?? false),
    hand: bool(o.hand, prev?.hand ?? false),
    sharing: bool(o.sharing, prev?.sharing ?? false),
  };
};
/** A guest's display name: printable characters only, spaces tidied, 2–40 characters; otherwise null. */
export function guestName(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const name = raw.replace(/[\p{C}<>]/gu, "").replace(/\s+/g, " ").trim().slice(0, 40).trim();
  return name.length >= 2 ? name : null;
}
const initialsOf = (name: string) => name.split(" ").filter(Boolean).map(w => [...w][0]).join("").slice(0, 2).toUpperCase() || "?";

type Ack = (res: unknown) => void;
const ackFn = (a: unknown): Ack => (typeof a === "function" ? (a as Ack) : () => {});

export function attachMeetings(server: HttpServer) {
  const io = new Server(server, { path: "/socket.io", maxHttpBufferSize: 256 * 1024, cors: { origin: false } });

  // Team members send their JWT in the handshake. Anyone else can join as a guest with just a name;
  // guests are labelled "(guest)" so nobody can pass themselves off as a teammate.
  io.use(async (socket, next) => {
    const token = String(socket.handshake.auth?.token || "");
    if (token) {
      try {
        const { sub } = jwt.verify(token, config.jwtSecret) as jwt.JwtPayload;
        const user = typeof sub === "string" && /^[a-f0-9]{24}$/.test(sub) ? await User.findById(sub).lean() : null;
        if (user) {
          const m = await Member.findOne({ slug: user.member }).lean();
          socket.data.user = { name: user.name, member: user.member, initials: m?.initials ?? user.name.slice(0, 2).toUpperCase() };
          return next();
        }
      } catch { /* expired or invalid login: fall through to guest */ }
    }
    const guest = guestName(socket.handshake.auth?.guestName);
    if (!guest) return next(new Error("unauthorized"));
    socket.data.user = { name: `${guest} (guest)`, member: "", initials: initialsOf(guest), guest: true };
    next();
  });

  io.on("connection", (socket: Socket) => {
    let roomId: string | null = null;
    const room = () => (roomId ? rooms.get(roomId) : undefined);
    const me = () => room()?.people.get(socket.id);
    const recordersPayload = (r: Room) => [...r.recorders].map(id => r.people.get(id)?.name).filter(Boolean);

    function leave() {
      const r = room();
      if (!r || !roomId) return;
      r.people.delete(socket.id);
      socket.leave(roomId);
      socket.to(roomId).emit("peer-left", { id: socket.id });
      if (r.recorders.delete(socket.id)) io.to(roomId).emit("recording", { recorders: recordersPayload(r) });
      const wasCohost = r.cohosts.delete(socket.id);
      if (r.spotlight === socket.id) { r.spotlight = ""; io.to(roomId).emit("spotlight", { id: "" }); }
      if (r.people.size === 0) rooms.delete(roomId);
      else if (r.host === socket.id) {
        r.host = nextHost(r);
        r.cohosts.delete(r.host);
        io.to(roomId).emit("roles", { ...rolesOf(r), change: { type: "host", id: r.host, by: null } });
      } else if (wasCohost) io.to(roomId).emit("roles", rolesOf(r));
      roomId = null;
    }

    socket.on("join", async (payload: unknown, ack: unknown) => {
      const done = ackFn(ack);
      const p = (payload && typeof payload === "object" ? payload : {}) as Record<string, unknown>;
      const id = String(p.room || "");
      if (!ROOM_ID.test(id)) return done({ error: "That meeting link isn't valid." });
      if (!(Number(p.v) >= PROTOCOL)) return done({ error: "The hub was updated while this page was open. Refresh the page (press F5, or pull down on a phone) to join.", outdated: true });
      leave();
      const r: Room = rooms.get(id) ?? { people: new Map(), chat: [], recorders: new Set<string>(), host: "", cohosts: new Set<string>(), owner: "", spotlight: "", removed: new Map() };
      if (r.people.size >= MAX_PEOPLE) return done({ error: `This meeting is full (${MAX_PEOPLE} people).` });
      const until = r.removed.get(personKey(socket.data.user));
      if (until && until > Date.now()) return done({ error: `The host removed you from this meeting. You can join again in ${Math.ceil((until - Date.now()) / 60_000)} min.` });
      rooms.set(id, r);
      roomId = id;
      const u = socket.data.user as { name: string; member: string; initials: string };
      const person: Participant = { id: socket.id, ...u, ...media(p.state), hand: false, sharing: false, joinedAt: Date.now() };
      const others = [...r.people.values()];
      r.people.set(socket.id, person);
      socket.join(id);
      socket.to(id).emit("peer-joined", person);
      if (!r.host || !r.people.has(r.host)) { r.host = socket.id; r.owner = person.member; } // whoever opens the room hosts it
      else if (person.member && person.member === r.owner && r.host !== socket.id) {
        // The host is back after dropping out: give the role back; whoever stood in stays a co-host.
        r.cohosts.add(r.host);
        r.cohosts.delete(socket.id);
        r.host = socket.id;
        socket.to(id).emit("roles", { ...rolesOf(r), change: { type: "host", id: r.host, by: null } });
      }
      done({ self: person, peers: others, chat: r.chat, recorders: recordersPayload(r), ...rolesOf(r), iceServers: await getIceServers() });
    });

    // Relay WebRTC offers, answers and ICE candidates to one person in the same room.
    socket.on("signal", (payload: unknown) => {
      const p = (payload && typeof payload === "object" ? payload : {}) as { to?: unknown; data?: unknown };
      const r = room();
      if (!r || typeof p.to !== "string" || !r.people.has(p.to)) return;
      io.to(p.to).emit("signal", { from: socket.id, data: p.data });
    });

    socket.on("state", (payload: unknown) => {
      const p = me();
      if (!p || !roomId) return;
      Object.assign(p, media(payload, p));
      io.to(roomId).emit("peer-state", { id: socket.id, state: media(p) });
    });

    // Anyone can lower someone's raised hand (like a host would).
    socket.on("lower-hand", (payload: unknown) => {
      const r = room();
      const id = (payload as { id?: unknown })?.id;
      const target = typeof id === "string" ? r?.people.get(id) : undefined;
      if (!target || !roomId) return;
      target.hand = false;
      io.to(roomId).emit("peer-state", { id: target.id, state: media(target), loweredBy: me()?.name });
    });

    socket.on("chat", (payload: unknown) => {
      const p = me();
      const r = room();
      const text = String((payload as { text?: unknown })?.text ?? "").trim().slice(0, 1000);
      if (!p || !r || !roomId || !text) return;
      const msg: ChatMessage = { id: randomUUID(), from: socket.id, name: p.name, member: p.member, text, at: Date.now() };
      r.chat.push(msg);
      if (r.chat.length > 200) r.chat.shift();
      io.to(roomId).emit("chat", msg);
    });

    // Ask one person (or everyone) to unmute. Browsers never let anyone switch on someone
    // else's microphone, so this shows them a prompt with an Unmute button.
    let lastAsk = 0;
    socket.on("ask-unmute", (payload: unknown) => {
      const p = me(), r = room();
      if (!p || !r || !roomId || Date.now() - lastAsk < 3000) return;
      lastAsk = Date.now();
      const to = (payload as { to?: unknown })?.to;
      const msg = { from: socket.id, name: p.name };
      if (to === "all") socket.to(roomId).emit("ask-unmute", msg);
      else if (typeof to === "string" && r.people.has(to)) io.to(to).emit("ask-unmute", msg);
    });

    // The host and co-hosts can mute one person or everyone. Co-hosts can't mute the host.
    // Only muting: nobody can switch on someone else's microphone (they get "ask to unmute" instead).
    socket.on("mute", (payload: unknown) => {
      const p = me(), r = room();
      if (!p || !r || !roomId || !canMute(r, socket.id)) return;
      const to = (payload as { to?: unknown })?.to;
      const targets = to === "all" ? [...r.people.values()].filter(x => x.id !== socket.id)
        : typeof to === "string" && to !== socket.id && r.people.has(to) ? [r.people.get(to)!] : [];
      for (const t of targets) {
        if (!canActOn(r, socket.id, t.id) || !t.mic) continue;
        t.mic = false;
        io.to(t.id).emit("force-mute", { by: p.name });
        io.to(roomId).emit("peer-state", { id: t.id, state: media(t) });
      }
    });

    // The host or a co-host can turn off someone's camera or stop their screen share (only off, never on).
    socket.on("stop-video", (payload: unknown) => {
      const p = me(), r = room();
      const { to, what } = (payload ?? {}) as { to?: unknown; what?: unknown };
      if (!p || !r || !roomId || typeof to !== "string" || !canActOn(r, socket.id, to)) return;
      const t = r.people.get(to)!;
      const kind = what === "share" ? "share" : "cam";
      if (kind === "share" ? !t.sharing : !t.cam) return;
      if (kind === "share") t.sharing = false; else t.cam = false;
      io.to(to).emit("force-off", { what: kind, by: p.name });
      io.to(roomId).emit("peer-state", { id: to, state: media(t) });
    });

    // Spotlight: the host or a co-host picks whose video everyone sees big ("" to clear).
    socket.on("spotlight", (payload: unknown) => {
      const p = me(), r = room();
      const id = (payload as { id?: unknown })?.id;
      if (!p || !r || !roomId || !canMute(r, socket.id) || typeof id !== "string" || (id && !r.people.has(id))) return;
      r.spotlight = id;
      io.to(roomId).emit("spotlight", { id, by: p.name });
    });

    // Remove someone from the meeting; they can't come back for a while.
    socket.on("remove", (payload: unknown) => {
      const p = me(), r = room();
      const to = (payload as { to?: unknown })?.to;
      if (!p || !r || !roomId || typeof to !== "string" || !canActOn(r, socket.id, to)) return;
      const t = r.people.get(to)!;
      r.removed.set(personKey(t), Date.now() + REMOVED_MS);
      io.to(to).emit("removed", { by: p.name });
      io.to(roomId).except(to).emit("toast", { text: `${p.name} removed ${t.name} from the meeting` });
      io.in(to).disconnectSockets(true);
    });

    // The host picks co-hosts, or hands the host role to someone else.
    socket.on("set-cohost", (payload: unknown) => {
      const p = me(), r = room();
      const { id, on } = (payload ?? {}) as { id?: unknown; on?: unknown };
      if (!p || !r || !roomId || r.host !== socket.id || typeof id !== "string" || id === socket.id || !r.people.has(id)) return;
      if (on === true) r.cohosts.add(id); else r.cohosts.delete(id);
      io.to(roomId).emit("roles", { ...rolesOf(r), change: { type: on === true ? "cohost" : "uncohost", id, by: p.name } });
    });
    socket.on("make-host", (payload: unknown) => {
      const p = me(), r = room();
      const id = (payload as { id?: unknown })?.id;
      if (!p || !r || !roomId || r.host !== socket.id || typeof id !== "string" || id === socket.id || !r.people.has(id)) return;
      r.host = id;
      r.owner = r.people.get(id)!.member;
      r.cohosts.delete(id);
      r.cohosts.add(socket.id); // the old host stays a co-host
      io.to(roomId).emit("roles", { ...rolesOf(r), change: { type: "host", id, by: p.name } });
    });

    socket.on("reaction", (payload: unknown) => {
      const p = me();
      const emoji = String((payload as { emoji?: unknown })?.emoji ?? "");
      if (!p || !roomId || !REACTIONS.includes(emoji)) return;
      io.to(roomId).emit("reaction", { from: socket.id, name: p.name, emoji });
    });

    // Recording happens in the recorder's own browser; everyone is told while it runs.
    socket.on("recording", (payload: unknown) => {
      const r = room();
      const p = me();
      if (!r || !p || !roomId) return;
      const on = (payload as { on?: unknown })?.on === true;
      if (on) r.recorders.add(socket.id); else r.recorders.delete(socket.id);
      io.to(roomId).emit("recording", { recorders: recordersPayload(r), by: p.name, on });
    });

    socket.on("leave", leave);
    socket.on("disconnect", leave);
  });

  return io;
}

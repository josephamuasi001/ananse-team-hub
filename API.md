# ANANSE Team Hub API

Base path: `/api`. Every request and response body is JSON.

**Auth.** Reading is open to everyone. Changing anything needs a token from register or login, sent as
`Authorization: Bearer <token>`. Tokens last 30 days. There's no logout endpoint because tokens are stateless: to log out, the client deletes its token.

**Errors.** Every error has the same shape and a matching status code:

```json
{ "error": "Invalid request: done Invalid input: expected boolean, received string",
  "details": [{ "field": "done", "message": "Invalid input: expected boolean, received string" }] }
```

| Status | When |
|---|---|
| 400 | Body or query failed validation, or the body isn't valid JSON |
| 401 | No token, or the token is invalid or expired |
| 403 | Logged in, but not allowed (someone else's Git record) |
| 404 | Unknown member, task, video or requirement, or unknown `/api` route |
| 409 | Email already registered, or the member already has an account |
| 413 | Body larger than 20 kB |
| 500 | Unexpected server error |

## Endpoints

| Method | Path | Body | Success response | Auth |
|---|---|---|---|---|
| GET | `/api/health` | none | `200 { status: "ok", db: "connected", time }` | No |
| POST | `/api/auth/register` | `{ name, email, password, member, studentId }` | `201 { token, user }` | No |
| POST | `/api/auth/login` | `{ email, password }`, where `email` may be your email **or your 8-digit student ID** | `200 { token, user }` | No |
| GET | `/api/auth/me` | none | `200 { user }` | Yes |
| GET | `/api/members` | none | `200 Member[]` | No |
| GET | `/api/members/:slug` | none | `200 Member` | No |
| GET | `/api/members/:slug/avatar` | none | `200` the image (cached; the URL carries `?v=<avatarVersion>`) or `404` | No |
| PUT | `/api/members/:slug/avatar` | the image itself: `image/jpeg`, `image/png` or `image/webp`, up to 300 KB (the hub crops and shrinks to 256×256 first) | `200 { avatarVersion }` | Yes, **own profile only** |
| DELETE | `/api/members/:slug/avatar` | none | `204` (back to initials) | Yes, **own profile only** |
| GET | `/api/tasks` (optional `?member=slug`) | none | `200 Task[]`, each with `code` (e.g. `JA-7KQ`), `kind` (`code`, `auto` or `other`), `source` (`github` or `manual`) and, when GitHub ticked it, `evidence { repo, number, url, title, at }` | No |
| PATCH | `/api/tasks/:key` | `{ done: boolean }` | `200 Task` | Yes, **the task's owner only** (403 for anyone else) |
| GET | `/api/version` | none | `200 { build }`: the live web app's script name; open pages compare it with their own and reload when it changed | No |
| GET | `/api/videos` (optional `?member=slug`) | none | `200 Video[]` | No |
| PUT | `/api/videos/:key/source` | `{ url }`: a YouTube video link, for a topic search | `200 Video` (progress starts again if the video changes) | Yes, **owner only** |
| POST | `/api/videos/:key/progress` | `{ segments: [[from, to], …], position, duration }` (seconds) | `200 Video` | Yes, **owner only** |
| GET | `/api/git` | none | `200 GitRecord[]` | No |
| PATCH | `/api/git/:slug` | any of `{ fe, be, pro, prr }` (whole numbers 0–99) | `200 GitRecord`; `409` once the record is counted from GitHub (`source: "github"`) | Yes, **own record only** |
| GET | `/api/github/status` | none | `200 { enabled, running, lastSync, lastError, lastTicked, repos }`; also starts a check if the last one is over 5 minutes old | No |
| POST | `/api/github/sync` | none | `200 { status, ticked[], unmatched[] }`: check GitHub now. `409` if no `GITHUB_TOKEN`, `429` if checked under a minute ago | Yes |
| GET | `/api/requirements` | none | `200 Requirement[]` | No |
| PATCH | `/api/requirements/:key` | `{ done: boolean }` | `200 Requirement` | Yes |
| GET | `/api/settings` | none | `200 { currentWeek, phases, due, milestones, modelsTable, gitTargets }` | No |
| GET | `/api/settings/currentWeek` | none | `200 { key: "currentWeek", value }` | No |
| PUT | `/api/settings/currentWeek` | `{ value: 0–12 }` (0 = not set) | `200 { key: "currentWeek", value }` | Yes |
| GET | `/api/events` (optional `?upcoming=true`) | none | `200 TeamEvent[]`, soonest first; `upcoming` leaves out events that have finished | No |
| POST | `/api/events` | `{ title, startsAt, details?, durationMinutes?, kind?, online?, room? }` | `201 TeamEvent` | Yes |
| PATCH | `/api/events/:id` | any of the POST fields | `200 TeamEvent` | Yes, **creator or group leader** |
| DELETE | `/api/events/:id` | none | `204` | Yes, **creator or group leader** |
| GET | `/api/meet/ice-status` | none | `200 { relay, provider }`: whether a TURN relay is working (no secrets) | No |
| GET | `/api/meet/rooms` | none | `200 [{ room, people: [{ name, member }], recording }]`: who is in a meeting right now | No |
| GET | `/api/messages?kind=announcement` (optional `limit` 1–200, `after=<ISO date>`) | none | `200 Message[]`, oldest first (the newest `limit`, default 50) | No |
| GET | `/api/messages?kind=chat` (same options) | none | `200 Message[]` | Yes (team chat is members only) |
| POST | `/api/messages` | `{ kind: "announcement" | "chat", text }` (1–2000 characters) | `201 Message` | Yes |
| DELETE | `/api/messages/:id` | none | `204` | Yes, **author or group leader** |
| GET | `/api/guides` | none | `200 { [taskKey]: { steps[], doneWhen, tip? } }`: the step-by-step guide for every task (milestone guides are in `GET /api/settings` as `milestoneGuides`) | No |

### Validation rules

- **register:** `name` 2–80 characters; `email` must be a valid address and not already registered; `password` at least 8 characters; `member` must be a member slug (`wendy`, `joseph`, `roland`, `gladys`, `marcia`) that doesn't already have an account. `studentId` must be the 8-digit student ID of that member (accounts are ID-specific).
- **events:** `title` 2–120 characters; `startsAt` an ISO date-time with a time zone, e.g. `2026-12-02T20:00:00Z` (Ghana time is GMT, so 8:00 pm in Accra is `20:00Z`); `durationMinutes` 0–1440 (default 60); `kind` is `meeting`, `deadline` or `other`; `room` uses lower-case letters, numbers and dashes (default `team`).
- **POST, PATCH and PUT bodies** reject unknown fields.

## Shapes

```ts
User        { id, name, email, member }                       // passwords are never returned
Member      { slug, order, name, initials, sid, role, lead, feature, models[], branches[], tasks[], claimed, avatarVersion }
Task        { key: "joseph-p3", member, order, week: 1–6, text, done, updatedBy?, updatedAt }
Video       { key: "joseph-w0", member, order, title, meta, url, why, search, status: 0|1|2, youtubeId, pickedTitle?, expectedSec?, durationSec, watchedSec, lastPosition, completedAt?, updatedBy?, updatedAt }
GitRecord   { member, fe, be, pro, prr, updatedAt }   // be = code commits, fe = writing commits (docs/, *.md, slides only), pro = PRs opened, prr = PRs reviewed & merged
Requirement { key: "req-crud", order, text, done, updatedBy?, updatedAt }
TeamEvent   { id, title, details, startsAt, durationMinutes, kind, online, room, createdBy, createdAt, updatedAt }
Message     { id, kind: "announcement" | "chat", text, author, authorName, createdAt }
```

`updatedBy` is the member slug of whoever last changed the item.

## Examples

```bash
# Register (returns a token)
curl -X POST https://<host>/api/auth/register -H "Content-Type: application/json" \
  -d '{"name":"Joseph Amuasi","email":"joseph@example.com","password":"a-good-password","member":"joseph","studentId":"22398083"}'

# Tick a checklist item
curl -X PATCH https://<host>/api/tasks/joseph-p0 -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" -d '{"done":true}'

# Update your own Git record
curl -X PATCH https://<host>/api/git/joseph -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" -d '{"fe":3,"be":2}'

# Set the course week (kept from the fork; ANANSE uses fixed deadlines instead)
curl -X PUT https://<host>/api/settings/currentWeek -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" -d '{"value":7}'
```

## Video watch tracking

Videos play inside the hub (YouTube's embedded player), and watch time is recorded automatically:

- While a video plays **in a visible tab**, the browser notes once a second how far playback moved. Jumps (seeking), speeds above **2×** and background tabs don't count.
- About every 10 seconds, and on pause or when leaving, it sends those parts as `segments` to `POST /api/videos/:key/progress`.
- The server checks every report: only the owner can send it; `duration` must match the course video's known length (within 3 min or 5%) and must not change between reports; and the new seconds claimed can't be more than 2× the real time since the last accepted report, plus 4 s (otherwise `429`). Parts already watched aren't counted twice.
- `watchedSec` is the total of the watched parts. `status` becomes 1 once anything is watched, and **2 (watched) automatically at 90%**. It can't be set by hand.
- Topic searches start with `youtubeId: null`. The owner picks a video with `PUT /api/videos/:key/source`, and the server checks with YouTube (oEmbed) that it exists and can be embedded.

## Meeting room (WebSocket)

Video meetings use Socket.IO at `/socket.io` on the same server. Audio and video travel directly between browsers (WebRTC); the server only introduces people and relays messages. Team members connect with `io({ path: "/socket.io", auth: { token } })` using the same JWT as the API. People without an account connect as guests with `auth: { guestName }`: 2–40 printable characters. They appear as "Name (guest)" with no member slug. If there's no valid token and no valid guest name, the connection is refused (`connect_error: "unauthorized"`).

| Direction | Event | Payload | What it does |
|---|---|---|---|
| client → server | `join` | `{ room, state: { mic, cam }, v }`, with an ack callback | Joins a room (max 12 people). `v` is the meeting protocol version (now 3); an older page gets `{ error, outdated: true }` and must refresh. The ack returns `{ self, peers, chat, recorders, host, cohosts, spotlight, iceServers }` or `{ error }`. Whoever opens an empty room becomes its host. Someone the host removed is refused for 10 minutes |
| client → server | `signal` | `{ to, data: { sdp } or { candidate } }` | Relays a WebRTC offer, answer or ICE candidate to one person |
| client → server | `state` | `{ mic, cam, hand, sharing }` | Updates your mic, camera, hand and screen-share state |
| client → server | `lower-hand` | `{ id }` | Lowers someone's raised hand |
| client → server | `mute` | `{ to: id or "all" }` | **Host or co-host only.** Mutes one person, or everyone else. Co-hosts can't mute the host. Nobody can unmute someone else |
| client → server | `stop-video` | `{ to, what: "cam" or "share" }` | **Host or co-host only.** Turns off someone's camera or stops their screen share (never turns them on) |
| client → server | `spotlight` | `{ id }` (`""` to clear) | **Host or co-host only.** Shows one person big for everyone |
| client → server | `remove` | `{ to }` | **Host or co-host only.** Removes someone from the meeting; they can't rejoin for 10 minutes |
| client → server | `set-cohost` | `{ id, on }` | **Host only.** Makes someone a co-host (they can mute people too), or removes it |
| client → server | `make-host` | `{ id }` | **Host only.** Hands the host role to someone; the old host stays a co-host |
| client → server | `chat` | `{ text }` (up to 1000 characters) | Sends a chat message to the room (the last 200 are kept while the room is open) |
| client → server | `reaction` | `{ emoji }`, one of 👍 👏 😂 ❤️ 🎉 😮 | Shows a reaction on your tile |
| client → server | `recording` | `{ on }` | Tells everyone you started or stopped recording |
| client → server | `leave` | none | Leaves the room (closing the tab also leaves it) |
| server → client | `peer-joined` / `peer-left` | participant / `{ id }` | Someone joined or left |
| server → client | `peer-state` | `{ id, state, loweredBy? }` | Someone's mic, camera, hand or sharing state changed |
| server → client | `force-mute` | `{ by }` | The host or a co-host muted you; your browser turns your mic off |
| server → client | `force-off` | `{ what, by }` | The host or a co-host turned off your camera (`cam`) or stopped your screen share (`share`) |
| server → client | `spotlight` | `{ id, by? }` | Who is in the spotlight now (`""` for nobody) |
| server → client | `removed` | `{ by }` | You were removed from the meeting; the server then disconnects you |
| server → client | `toast` | `{ text }` | A short notice for everyone (e.g. who was removed) |
| server → client | `roles` | `{ host, cohosts, change? }` | The host or co-hosts changed. If the host leaves, the longest-present co-host (else team member, else guest) takes over; the team member who opened the room gets it back on rejoining |
| server → client | `signal`, `chat`, `reaction`, `recording` | as above, with `from` | Relayed to the room |

Recording happens in the recorder's own browser (canvas + `MediaRecorder`) and downloads as a `.webm` video. Nothing is uploaded.

**Relay (TURN) for remote members.** Browsers find each other with STUN, but on mobile data and strict Wi-Fi a direct connection is blocked and calls need a TURN relay. Set **one** of these in the Render environment: `CLOUDFLARE_TURN_KEY_ID` + `CLOUDFLARE_TURN_API_TOKEN` (recommended: 1,000 GB a month free), or `METERED_TURN_APP` + `METERED_TURN_API_KEY`, or `TURN_URLS` + `TURN_USERNAME` + `TURN_CREDENTIAL`. The server turns provider keys into short-lived credentials (keys never reach the browser). `GET /api/meet/ice-status` returns `{ relay: true|false, provider }`. Add `?relay=1` to a meeting link to force the relay when testing.

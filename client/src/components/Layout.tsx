import { useEffect } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router";
import { useCall } from "../lib/call";
import { useHub } from "../lib/hub";
import { useAppUpdate } from "../lib/update";
import { CallDock } from "../pages/Meet";
import { first } from "../lib/logic";
import { EventBanner, NotifyBell, useReminders, useUnread } from "./Notify";

const VIEWS = ["team", "roadmap", "requirements", "how", "meetings", "chat"] as const;

export default function Layout() {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const { user, logout, members, chat } = useHub();
  const { call, end: endCall } = useCall();
  useAppUpdate(pathname, !!call);
  const unreadChat = useUnread("chat", chat, user?.member);
  useReminders();

  // Old hub links used #team, #roadmap, #joseph…; send them to the matching route.
  useEffect(() => {
    const h = hash.slice(1);
    if (h && /^[a-z-]+$/.test(h) && pathname === "/") navigate("/" + h, { replace: true });
  }, [hash, pathname, navigate]);

  // Same as the reference's route(): every view change starts at the top.
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  const seg = pathname.split("/")[1] || "team";
  const active = seg === "meet" ? "meetings" : (VIEWS as readonly string[]).includes(seg) ? seg : seg === "login" || seg === "register" ? "" : "team";
  const inMeeting = seg === "meet";
  const me = user ? members.find(m => m.slug === user.member) : undefined;

  return (
    <>
      <header className="top"><div className="wrap">
        <Link className="brand" to="/team"><i><SpiderMark /></i>ANANSE <small>Team Hub · DCIT 313</small></Link>
        <nav className="views" aria-label="Views">
          <Link to="/team" aria-current={active === "team" ? "page" : undefined}>Team</Link>
          <Link to="/roadmap" aria-current={active === "roadmap" ? "page" : undefined}>Roadmap</Link>
          <Link to="/requirements" aria-current={active === "requirements" ? "page" : undefined}>Requirements</Link>
          <Link to="/how" aria-current={active === "how" ? "page" : undefined}>How it works</Link>
          <Link to="/meetings" aria-current={active === "meetings" ? "page" : undefined}>Meetings</Link>
          <Link to="/chat" className="chatlink" aria-current={active === "chat" ? "page" : undefined} aria-label={`Chat${unreadChat ? `, ${unreadChat} new` : ""}`}>Chat{unreadChat && active !== "chat" ? <span className="badge">{unreadChat}</span> : null}</Link>
          <NotifyBell />
          {user ? (
            <>
              <Link to={"/" + user.member} className="me" title={`Logged in as ${user.name}`}>{me ? first(me) : user.name.split(" ")[0]}</Link>
              <button type="button" className="navbtn" onClick={() => { if (call) { call.client.leave(); endCall(); } logout(); navigate("/team"); }}>Log out</button>
            </>
          ) : (
            <Link to="/login" aria-current={seg === "login" || seg === "register" ? "page" : undefined}>Log in</Link>
          )}
        </nav>
      </div></header>
      <EventBanner />

      <main>
        <Outlet />
        <CallDock />
      </main>

      {inMeeting ? null : <footer className="band"><div className="wrap">ANANSE · a crop disease agent for Ghanaian smallholder farmers · DCIT 313 · University of Ghana, Legon</div></footer>}
    </>
  );
}

/** The brand mark: a small white spider with a gold kente band. */
function SpiderMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 1v5" stroke="#fff" strokeWidth="1" opacity=".7" />
      <g stroke="#fff" strokeWidth="1.5" fill="none" strokeLinecap="round">
        <path d="M10 11 6 7 3 8M10 13 5 12 2 14M10 15 6 17 4 21M11 16 9 20 8 23M14 11l4-4 3 1M14 13l5-1 3 2M14 15l4 2 2 4M13 16l2 4 1 3" />
      </g>
      <ellipse cx="12" cy="15.5" rx="3.2" ry="4" fill="#fff" />
      <circle cx="12" cy="9.5" r="2.4" fill="#fff" />
      <path d="M9.6 15l1.2-1.2 1.2 1.2 1.2-1.2 1.2 1.2" stroke="#e3a008" strokeWidth="1.2" fill="none" />
    </svg>
  );
}

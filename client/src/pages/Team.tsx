import { Link } from "react-router";
import { StackSplit } from "../components/GithubBits";
import { CountUp, Meter, SyncLine } from "../components/bits";
import { useHub } from "../lib/hub";
import { G, gitOk, pctOf, targets } from "../lib/logic";
import { shortWhen } from "../lib/time";
import { fmtDur, studyTotals } from "../components/Study";
import { Avatar } from "../components/Avatar";
import { Linkify } from "./Chat";

export default function Team() {
  const { members, items, videos, miles, done, vp, git, due, GT, user, ready } = useHub();
  const T = targets(due);
  const p = pctOf(items, done);
  const nm = miles.findIndex((_x, k) => pctOf(items.filter(i => i.w === k + 1), done) < 100);
  const allCount = ready
    ? items.filter(i => done[i.id]).length + " of " + items.length + " team tasks ticked off · " +
      (nm < 0 ? "all milestones complete" : "next: M" + (nm + 1) + " " + miles[nm][0] + ", by " + T[nm])
    : "";

  return (
    <section data-view="team" className="band on"><div className="wrap">
      <AnnouncementStrip />
      <div className="hero">
        <div>
          <h1>Who builds which part of ANANSE</h1>
          <p className="lede">Our DCIT 313 project: an agent that takes one cassava or maize leaf photo and does exactly one of three things: <b>diagnose</b> with a sourced guidance card, ask the farmer to <b>retake</b> the photo, or <b>refer</b> them to an extension officer. We build it from scratch as a team: each of us builds one part from the roadmap in our own commits, writes it up and defends it alone at the viva. Pick your name to see your part, your checklist with step-by-step guides, and what to study.</p>
          <div style={{ marginTop: 24 }}>
            <div className="big"><span id="allPct"><CountUp value={p} />%</span> <small>done</small></div>
            <Meter pct={p} style={{ marginTop: 12 }} />
            <p className="note" id="allCount">{allCount}</p>
          </div>
          <SyncLine />
        </div>
        <div className="board" id="board">
          {members.map(m => {
            const mine = items.filter(i => i.m.slug === m.slug);
            const mp = pctOf(mine, done);
            const vids = videos[m.slug] ?? [];
            const st = studyTotals(vids, vp);
            const g = G(git, m.slug), tot = g.fe + g.be;
            return (
              <Link className="mcard" to={"/" + m.slug} key={m.slug}>
                <Avatar m={m} />
                <span>
                  <b>{m.name}{m.lead ? " 🕸️" : ""}{user?.member === m.slug ? <> <span className="tag">You</span></> : null}</b>
                  <span className="meta"> · {m.role}</span>
                  <Meter pct={mp} />
                  <StackSplit slug={m.slug} compact />
                  <span className="meta">
                    <span>{"Videos " + st.done + "/" + st.total + (st.watched ? " · " + fmtDur(st.watched) + " watched" : "")}</span> · <span>{gitOk(git, m.slug, GT) ? "Git targets met ✓" : "Git: " + tot + "/" + GT.total + " commits, " + g.pro + "/" + GT.pro + " PRs, " + g.prr + "/" + GT.prr + " merged"}</span>
                  </span>
                </span>
                <span className="pct"><CountUp value={mp} ms={700} />%</span>
              </Link>
            );
          })}
        </div>
      </div>
      <div className="stack">
        <div><h3 style={{ marginBottom: 10 }}>The agent loop: who builds each step</h3>
          <div className="loop">
            <div><b>Photo + crop</b><small>The farmer picks cassava or maize and takes one leaf photo</small><em>Joseph · app.py → Wendy · pipeline.py</em></div>
            <div><b>Quality gate</b><small>Too blurry, dark or bright? → RETAKE</small><em>Sadiq · quality.py</em></div>
            <div><b>Model</b><small>MobileNetV2 (TFLite), calibrated, masked to the chosen crop</small><em>Roland · notebooks 02–03 · Wendy · 04 + TFLite</em></div>
            <div><b>Decision</b><small>Confident enough → DIAGNOSE, otherwise → REFER</small><em>Joseph · agent.py</em></div>
            <div><b>Card + log</b><small>Sourced guidance card, one log row, no personal data</small><em>Gladys · guidance.json</em></div>
          </div>
          <p className="note">The data behind the model (CCMT, duplicates, the frozen split) is Gladys's; the tests, evaluation and field check are Sadiq's. Repo: <a href="https://github.com/DCIT313-AI-ANANSE/ananse" target="_blank" rel="noreferrer">github.com/DCIT313-AI-ANANSE/ananse</a></p>
        </div>
        <div className="later"><b>Ground rules</b><p>No LLM in ANANSE. No invented advice, and no pesticide names or doses. Build your own part, one branch and one PR per task; Sadiq reviews every PR. Never tune on the test set: it is used once, after the model freeze (27 Dec). Make your own commits and log any AI help. Write only what you really did.</p></div>
      </div>
      <Link className="cta" to="/how"><h3>How ANANSE works, and the targets we're building to</h3><span>The three actions · the agent loop · the targets →</span></Link>
    </div></section>
  );
}

/** The latest announcements (last 14 days), shown above everything else on the Team page. */
function AnnouncementStrip() {
  const { announcements } = useHub();
  const recent = [...announcements].reverse().filter(a => Date.now() - new Date(a.createdAt).getTime() < 14 * 86_400_000).slice(0, 2);
  if (!recent.length) return null;
  return (
    <div className="annstrip" role="region" aria-label="Announcements">
      <div className="annhead"><b>📣 Announcements</b><Link to="/chat">See all and post →</Link></div>
      {recent.map(a => (
        <p key={a.id}><span className="annmeta">{a.authorName} · {shortWhen(a.createdAt)}</span><Linkify text={a.text} /></p>
      ))}
    </div>
  );
}

import BuildMap from "../components/BuildMap";
import MilestoneBoard from "../components/MilestoneBoard";
import { LoginNote } from "../components/bits";
import { GithubLine } from "../components/GithubBits";
import { useHub } from "../lib/hub";
import { nextDeadline } from "../lib/logic";

export default function Roadmap() {
  const { user } = useHub();
  const next = nextDeadline();

  return (
    <section data-view="roadmap" className="band on"><div className="wrap">
      <h1>From now to the viva</h1>
      <p className="lede">Six milestones, from an empty repo to the viva. M3 is due on 17 December, M4 on 8 January, and the final package, demo and viva on 14–15 January (DCIT 313 handbook). We build ANANSE from scratch in the team repo, following the roadmap (28 Nov): data and baseline first, the model frozen by 27 December, then integration, evaluation, writing and the viva.</p>
      {next ? (
        <div className="deadline" role="status">
          <span aria-hidden="true">⏳</span>
          <b>{next.days === 1 ? "1 day" : `${next.days} days`} to {next.name}</b>
          <span>{next.date.toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short", year: "numeric" })}</span>
        </div>
      ) : <div className="deadline"><b>All handbook deadlines have passed.</b></div>}
      <LoginNote style={{ marginTop: 8 }} />
      <GithubLine />
      {user ? <p className="note" style={{ marginTop: 8 }}>You can tick only your own tasks. Everyone else's are view-only.</p> : null}

      <h2 style={{ marginTop: 28 }}>How everyone's parts make ANANSE</h2>
      <p className="lede">The parts of the agent and its write-up, from the data to the viva. Each shows who owns it and how many of its tasks are done. Click a part to see its tasks. Below, every member has a spider on their own thread that moves to the level they've reached. Everyone sees the same spiders, and they move as soon as tasks are ticked.</p>
      <BuildMap />

      <h2 style={{ marginTop: 36 }}>Milestones</h2>
      <p className="lede">Follow the thread from Start to M6. Ananse and the coloured part of the thread show how far the team has got, and it grows as tasks are ticked. Click a milestone to see what's done and what's still to do, for you or the whole team.</p>
      <MilestoneBoard />

    </div></section>
  );
}

import { Link } from "react-router";
import { Chk, LoginNote } from "../components/bits";
import { useHub } from "../lib/hub";
import { G, first, gitOk } from "../lib/logic";

export default function Requirements() {
  const { members, reqItems, modelsTable, done, git, GT, ready } = useHub();
  const name = (slug: string) => { const m = members.find(x => x.slug === slug); return m ? first(m) : slug; };

  return (
    <section data-view="requirements" className="band on"><div className="wrap">
      <h1>What the handbook requires</h1>
      <p className="lede">From the DCIT 313 Semester Project Handbook 2026/2027 and the team's checklist (<code>docs/HANDBOOK_CHECKLIST.md</code>). Tick each one off as a group only once it's really done.</p>
      <div className="cols">
        <div style={{ display: "grid", gap: 20, alignContent: "start" }}>
          <div className="box"><h3>Non-negotiables and the final package</h3>
            <LoginNote style={{ margin: "0 0 6px" }} />
            <div id="reqs">{reqItems.map(r => <Chk key={r.id} id={r.id} t={r.t} />)}</div>
            <p className="note"><b id="reqPct">{ready ? reqItems.filter(r => done[r.id]).length + " of " + reqItems.length : ""}</b> of requirements met</p></div>
          <div className="box"><h3>The parts of ANANSE and their owners</h3>
            <div className="scroll"><table className="tbl"><thead><tr><th>Part</th><th>What it does</th><th>Owner</th></tr></thead><tbody id="models">
              {modelsTable.map(x => <tr key={x[0]}><td><code>{x[0]}</code></td><td>{x[1]}</td><td><Link to={"/" + x[2]}>{name(x[2])}</Link></td></tr>)}
            </tbody></table></div>
            <p className="note">Planned roles come from the team roadmap (28 Nov 2026). Each of us builds our own part in the team repo and is examined on it alone at the viva.</p></div>
        </div>
        <div style={{ display: "grid", gap: 20, alignContent: "start" }}>
          <div className="box"><h3>Repo rules for every member</h3>
            <ul className="plain">
              <li>One branch per task, never work on <code>main</code>: use the branch names on your page (e.g. <code>quality-check</code>, <code>agent-logic</code>), or <code>docs/&lt;task&gt;-&lt;your-name&gt;</code> for writing. Pull the latest main before you start.</li>
              <li><b>Make every commit yourself, from your own GitHub account.</b> AI help is allowed, but log it in <code>ai_use_log.md</code> and never submit what you can't explain. Never let an AI tool commit, push, open or merge PRs for you.</li>
              <li>Every PR is reviewed by Sadiq (roadmap rule) and merged by a teammate. <b>Never merge your own PR.</b></li>
              <li>Open at least <b>{GT.pro}</b> pull requests (code and writing) and merge at least <b>{GT.prr}</b> teammates' PRs.</li>
              <li>Make at least <b>{GT.total}</b> real commits, at least <b>{GT.be}</b> of code and <b>{GT.fe}</b> of writing. A commit counts as writing when it only changes <code>docs/</code>, <code>*.md</code> or slides.</li>
              <li><b>The test set is sacred:</b> once Gladys freezes <code>data/splits.csv</code>, nobody changes it. Train and tune on train and validation only. The model is frozen as <code>model-v1.0</code> by 27 Dec, and only then is the test set used, once.</li>
              <li>Build your own part from scratch: no copying code or text from other projects or old repos. Numbers live in <code>config.json</code>, never in code. Seed 42 everywhere. No photos of people, no personal data, no pesticide names or doses.</li>
              <li>Link your Git email to your GitHub account, or your commits won't be credited.</li>
            </ul>
            <div id="gitTeam" className="gteam">
              {members.map(m => {
                const g = G(git, m.slug);
                return <Link key={m.slug} to={"/" + m.slug} className={gitOk(git, m.slug, GT) ? "ok" : ""}><b>{first(m)}</b><span>{g.fe + g.be}/{GT.total} commits · {g.pro}/{GT.pro} PRs · {g.prr}/{GT.prr} merged</span></Link>;
              })}
            </div>
          </div>
          <div className="box"><h3>Individual work (handbook §10–11)</h3>
            <ul className="plain">
              <li><b>Viva (3 marks):</b> explain the problem and your contribution; walk through one algorithm, design decision or piece of code without help; interpret one real result, limitation or failure. Practise with <code>docs/VIVA_GUIDE.md</code>.</li>
              <li><b>Contribution log (doc 07):</b> write your own row, truthfully, with evidence. Fabricated contributions and undisclosed AI use are penalised.</li>
              <li><b>Demo video:</b> 5–8 minutes, showing a normal, an edge and a failure case (<code>docs/06_Demo_Script.md</code>).</li>
            </ul></div>
        </div>
      </div>
    </div></section>
  );
}

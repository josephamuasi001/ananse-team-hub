import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router";
import { useHub } from "../lib/hub";
import { first } from "../lib/logic";
import type { Item, Member } from "../lib/types";
import { Avatar } from "./Avatar";
import { colorOf, SideSpider } from "./Spider";
import { reducedMotion } from "../lib/motion";

/**
 * ANANSE's agent loop and its write-up, part by part, and which member's tasks build each part.
 * A task belongs to a part when its owner and text match. Tasks that aren't about a part
 * (Git set-up, reviewing PRs, meetings) still move the member's spider but aren't parts.
 */
const ALL = ["joseph", "roland", "gladys", "wendy", "sadiq"];
const REPORT = /report §|M3 document|M4 document|Draft the full report|Final report edit|datasheet|contribution log|training run|Wireframe|test plan|pipeline contract/;
const FINAL = /Hand in|Submit every file|Upload the demo|slides|demo video|Practise|mock viva|Defend your part/;
const STOPS: { key: string; icon: string; name: string; what: string; parts: [string, RegExp][] }[] = [
  { key: "data", icon: "🗂️", name: "Data & split", what: "CCMT raw images, licence, duplicates, the frozen 70/15/15 split, spot-check",
    parts: [["gladys", /CCMT|cassava and maize only|near-duplicates|70\/15\/15|two splits|Spot-check/], ["roland", /duplicates and the split/]] },
  { key: "model", icon: "🧠", name: "Model", what: "Baseline, fine-tuning, calibration, threshold, TFLite, model-v1.0",
    parts: [["roland", /Baseline:|baseline's validation|baseline failures|Fine-tune|Freeze the model/], ["wendy", /Temperature scaling|Export to TFLite/]] },
  { key: "quality", icon: "🔍", name: "Quality gate & tests", what: "Blur and brightness → RETAKE, and the pytest tests",
    parts: [["sadiq", /quality\.py|Tune the cut-offs|Unit tests for decide|Unit and integration|Review every PR/]] },
  { key: "decide", icon: "⚖️", name: "Decision & log", what: "config.json, the crop mask, DIAGNOSE / RETAKE / REFER, the case log",
    parts: [["joseph", /folder structure|config\.json|Action class|Crop mask|Decision function|Case logger/]] },
  { key: "app", icon: "📱", name: "App & pipeline", what: "predict() behind the app, the TFLite runtime, the Gradio screens and three cards, live on phones",
    parts: [["wendy", /pipeline contract|Pipeline skeleton|Card data|TFLite model once|Chain quality|Tests for predict|Wire the real model|Deploy the app|Time predict|screenshots/], ["joseph", /Gradio|three card types|Result cards|High \/ Medium|Wire the real model/]] },
  { key: "field", icon: "🌱", name: "Guidance & evaluation", what: "12 cited guidance cards, the single test run, 30–50 own photos, error analysis",
    parts: [["gladys", /guidance card|field-check photos|Error analysis/], ["roland", /final test-set/], ["sadiq", /final test-set|Metrics table|Field check:/]] },
  { key: "report", icon: "📝", name: "Report & documents", what: "M3, M4, each report section in its owner's words, doc 07",
    parts: ALL.map(slug => [slug, REPORT] as [string, RegExp]) },
  { key: "final", icon: "🎓", name: "Submitted & defended", what: "Slides, demo video, eight files, everyone's viva",
    parts: ALL.map(slug => [slug, FINAL] as [string, RegExp]) },
];

interface StopStat { key: string; list: Item[]; done: number; pct: number; by: string[] }

export default function BuildMap() {
  const { items, done, members, miles, user, ready } = useHub();
  const [open, setOpen] = useState<string | null>(null);
  const [flash, setFlash] = useState<Record<string, number>>({});
  const prevDone = useRef<Record<string, number> | null>(null);

  const stops: StopStat[] = STOPS.map(s => {
    const list = items.filter(i => s.parts.some(([who, re]) => i.m.slug === who && re.test(i.t)));
    const d = list.filter(i => done[i.id]).length;
    return { key: s.key, list, done: d, pct: list.length ? Math.round((100 * d) / list.length) : 0, by: [...new Set(s.parts.map(p => p[0]))] };
  });
  const partsTotal = stops.reduce((t, s) => t + s.list.length, 0);
  const partsDone = stops.reduce((t, s) => t + s.done, 0);
  const appPct = partsTotal ? Math.round((100 * partsDone) / partsTotal) : 0;

  // Live: when anyone ticks a part (the hub refreshes every 10 s), that stop flashes "+1".
  const doneKey = stops.map(s => s.done).join(",");
  useEffect(() => {
    if (!ready) return;
    const now = Object.fromEntries(stops.map(s => [s.key, s.done]));
    const was = prevDone.current;
    prevDone.current = now;
    if (!was) return;
    const up = Object.fromEntries(Object.entries(now).filter(([k, v]) => v > (was[k] ?? 0)).map(([k, v]) => [k, v - (was[k] ?? 0)]));
    if (!Object.keys(up).length) return;
    setFlash(up);
    const t = setTimeout(() => setFlash({}), 2600);
    return () => clearTimeout(t);
  }, [doneKey, ready]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!ready || !members.length) return <div className="build" aria-busy="true" />;
  const sel = STOPS.find(s => s.key === open);
  const selStat = stops.find(s => s.key === open);

  return (
    <div className="build">
      <div className="build-head">
        <span className="livepill"><i aria-hidden="true" /> Live</span>
        <b>ANANSE is {appPct}% built</b>
        <span className="build-bar" aria-hidden="true"><span style={{ width: appPct + "%" }} /></span>
        <span className="note" style={{ margin: 0 }}>{partsDone} of {partsTotal} parts done · moves as soon as anyone ticks a task</span>
      </div>

      {/* 1. The parts of ANANSE, and who owns each */}
      <ol className="journey" aria-label="The parts of ANANSE">
        {STOPS.map((s, k) => {
          const st = stops[k];
          const state = st.pct === 100 ? "done" : st.done > 0 ? "building" : "todo";
          return (
            <li key={s.key} className={`jstop ${state}${open === s.key ? " sel" : ""}${flash[s.key] ? " flash" : ""}`}
              style={{ "--c": colorOf(st.by[0]), "--p": st.pct + "%" } as CSSProperties}>
              <button type="button" onClick={() => setOpen(o => (o === s.key ? null : s.key))} aria-expanded={open === s.key} aria-controls="jparts">
                <span className="js-n">{k + 1}</span>
                <span className="js-ic" aria-hidden="true">{s.icon}</span>
                <b className="js-name">{s.name}</b>
                <span className="js-what">{s.what}</span>
                <span className="js-who">
                  {st.by.map(slug => <span key={slug} className="js-av" style={{ "--c": colorOf(slug) } as CSSProperties} title={members.find(m => m.slug === slug)?.name}><Avatar slug={slug} className="pav" /></span>)}
                </span>
                <span className="js-bar" aria-hidden="true"><span /></span>
                <span className="js-pct">{st.pct === 100 ? "✓ Built" : `${st.done} of ${st.list.length} parts`}</span>
                {flash[s.key] ? <span className="js-plus" aria-live="polite">+{flash[s.key]}</span> : null}
              </button>
              {k < STOPS.length - 1 ? <span className={"js-link" + (st.done > 0 ? " on" : "")} aria-hidden="true" /> : null}
            </li>
          );
        })}
        <li className={"jstop finish" + (appPct === 100 ? " done" : "")}>
          <div className="js-finish"><span aria-hidden="true">🏁</span><b>Ready to submit</b><span className="js-pct">{appPct}%</span></div>
        </li>
      </ol>

      {sel && selStat ? (
        <div className="jparts" id="jparts">
          <h3>{sel.icon} {sel.name}: the parts</h3>
          <div className="jp-cols">
            {selStat.by.map(slug => {
              const mine = selStat.list.filter(i => i.m.slug === slug);
              const m = members.find(x => x.slug === slug);
              return (
                <div key={slug} className="jp-col" style={{ "--c": colorOf(slug) } as CSSProperties}>
                  <h4><Avatar slug={slug} className="pav" /> <Link to={"/" + slug}>{m ? first(m) : slug}</Link> <em>{mine.filter(i => done[i.id]).length}/{mine.length}</em></h4>
                  <ul>{mine.map(i => <li key={i.id} className={done[i.id] ? "ok" : ""}><span aria-hidden="true">{done[i.id] ? "✓" : "○"}</span> {i.t}<span className="sr"> ({done[i.id] ? "done" : "not done"})</span></li>)}</ul>
                </div>
              );
            })}
          </div>
        </div>
      ) : <p className="note" style={{ marginTop: 10 }}>Click a part to see every task that builds it and who owns it.</p>}

      {/* 2. Each member's spider, at the level they've reached */}
      <h3 className="lanes-title">Everyone's spider, on their own thread</h3>
      <p className="note" style={{ margin: "0 0 10px" }}>Hover over a thread (or tap it) to replay it from 0%. A dot appears at each finished task, with what it was and the % it got them to.</p>
      <div className="lanes">
        {members.map(m => <Lane key={m.slug} m={m} items={items} done={done} n={miles.length || 6} me={user?.member === m.slug} />)}
      </div>
    </div>
  );
}

/** One finished task on a member's lane: where along the road it put them. */
interface Stop { id: string; text: string; w: number; at: number; pr?: string }

/** How the replay moves: drive to each stop (speed by distance), pause there so its card can be read. */
const DRIVE_PER_ROAD = 14000; // ms to drive the whole road (slow, so it can be followed)
const PAUSE = 1700; // ms at each stop, long enough to read its card
const MIN_HOP = 750;

/**
 * One member's thread: checkpoints M1–M6 and a spider at how far they've got.
 * Hover, focus or tap the thread to replay it: the spider goes back to 0% and walks slowly
 * forward, dropping a green dot at each finished task with a card saying what it was and at what %.
 */
function Lane({ m, items, done, n, me }: { m: Member; items: Item[]; done: Record<string, boolean>; n: number; me: boolean }) {
  const { tmeta } = useHub();
  const stats = Array.from({ length: n }, (_, k) => {
    const list = items.filter(i => i.w === k + 1 && i.m.slug === m.slug);
    const d = list.filter(i => done[i.id]).length;
    return { list, pct: list.length ? d / list.length : 0 };
  });
  const covered = stats.reduce((a, b) => a + b.pct, 0) / n;
  const level = stats.findIndex(s => s.pct < 1);
  const pct = Math.round(covered * 100);

  // Each ticked task moves the spider 1/(n × tasks in its milestone) of the road, milestone by milestone.
  const stops: Stop[] = [];
  let run = 0;
  for (const s of stats) for (const i of s.list) {
    if (!done[i.id]) continue;
    run += 1 / (n * s.list.length);
    const ev = tmeta[i.id]?.source === "github" ? tmeta[i.id]?.evidence : undefined;
    stops.push({ id: i.id, text: i.t, w: i.w, at: run, pr: ev ? (ev.number ? `PR #${ev.number}` : "a commit") : undefined });
  }

  // Normal view: drive in from the start on first show, then to each new spot; wheels spin while moving.
  const [shown, setShown] = useState(0);
  const [moving, setMoving] = useState(false);
  useEffect(() => {
    const f = requestAnimationFrame(() => setShown(covered));
    if (Math.abs(covered - shown) > 1e-4) {
      setMoving(true);
      const t = setTimeout(() => setMoving(false), 1900);
      return () => { cancelAnimationFrame(f); clearTimeout(t); };
    }
    return () => cancelAnimationFrame(f);
  }, [covered]); // eslint-disable-line react-hooks/exhaustive-deps

  // Replay: `pos` is where the spider is (0–1), `paused` is true while it stops at a task.
  const [replay, setReplay] = useState<{ pos: number; paused: boolean; finished: boolean } | null>(null);
  const raf = useRef(0);
  const startedAt = useRef(0); // a tap fires mouseenter then click: don't let that click stop the replay it just started
  const start = () => {
    if (replay) return; // already replaying (e.g. focus after hover)
    startedAt.current = Date.now();
    cancelAnimationFrame(raf.current);
    if (reducedMotion()) { setReplay({ pos: covered, paused: true, finished: true }); return; }
    // Timeline: drive 0 → stop 1, pause, drive → stop 2, pause, … then on to where they are now.
    const legs: { from: number; to: number; t0: number; t1: number; pause: boolean }[] = [];
    let t = 0, x = 0;
    for (const p of [...stops.map(s => s.at), covered]) {
      const ms = Math.max(MIN_HOP, Math.abs(p - x) * DRIVE_PER_ROAD);
      legs.push({ from: x, to: p, t0: t, t1: t + ms, pause: false });
      t += ms;
      legs.push({ from: p, to: p, t0: t, t1: t + PAUSE, pause: true });
      t += PAUSE;
      x = p;
    }
    const total = t, began = performance.now();
    const step = (now: number) => {
      const e = now - began;
      if (e >= total) { setReplay({ pos: covered, paused: true, finished: true }); return; }
      const leg = legs.find(l => e < l.t1)!;
      const k = (e - leg.t0) / (leg.t1 - leg.t0), ease = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      setReplay({ pos: leg.from + (leg.to - leg.from) * (leg.pause ? 1 : ease), paused: leg.pause, finished: false });
      raf.current = requestAnimationFrame(step);
    };
    setReplay({ pos: 0, paused: false, finished: false });
    raf.current = requestAnimationFrame(step);
  };
  const end = () => { cancelAnimationFrame(raf.current); setReplay(null); };
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const where = level < 0 ? "Finished" : `M${level + 1}`;
  const pos = replay ? replay.pos : shown;
  const passed = replay ? stops.filter(s => s.at <= replay.pos + 1e-6) : [];
  const current = replay && !replay.finished && replay.paused ? passed[passed.length - 1] : undefined;
  const side = (x: number) => (x < 0.18 ? " l" : x > 0.82 ? " r" : "");
  const who = me ? "You" : first(m);

  return (
    <div className={"lane" + (me ? " me" : "") + (replay ? " replaying" : "")} style={{ "--c": colorOf(m.slug), "--p": pos } as CSSProperties}
      onMouseEnter={start} onMouseLeave={end} onFocus={start} onBlur={end}>
      <Link to={"/" + m.slug} className="lane-who">
        <Avatar m={m} className="pav" />
        <span><b>{first(m)}{me ? " (you)" : ""}</b><small>{m.feature.split(":")[0]}</small></span>
      </Link>
      <div className="lane-track" tabIndex={0} role="button" aria-label={`Replay ${first(m)}'s journey: ${stops.length} task${stops.length === 1 ? "" : "s"} done, ${pct}% of the thread`}
        onClick={() => { if (!replay) start(); else if (Date.now() - startedAt.current > 600) end(); }} onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (replay) end(); else start(); } }}>
        <span className="lane-fill" aria-hidden="true" />
        {Array.from({ length: n }, (_, k) => (
          <span key={k} className={"lane-cp" + (stats[k].pct >= 1 ? " ok" : "")} style={{ left: `calc(${((k + 1) / n) * 100}% - 2px)` }} aria-hidden="true">M{k + 1}</span>
        ))}
        {passed.map(s => (
          <span key={s.id} className={"lane-dot" + (s === current ? " on" : "")} style={{ "--at": s.at } as CSSProperties} title={`${Math.round(s.at * 100)}% · ${s.text}`} aria-hidden="true" />
        ))}
        {current ? (
          <span className={"lane-card" + side(current.at)} style={{ "--at": current.at } as CSSProperties} key={current.id}>
            <span className="lc-top"><b>✓ {Math.round(current.at * 100)}%</b> <span>M{current.w} · task {passed.length} of {stops.length}</span></span>
            <span className="lc-text">{current.text}</span>
            {current.pr ? <span className="lc-pr">Confirmed by GitHub · {current.pr}</span> : null}
          </span>
        ) : null}
        {replay?.finished ? (
          <span className={"lane-card done" + side(covered)} style={{ "--at": covered } as CSSProperties}>
            <span className="lc-top"><b>🏁 {pct}%</b> <span>{where === "Finished" ? "Thread finished" : `now on ${where}`}</span></span>
            <span className="lc-text">{stops.length ? `${who} ${me ? "have" : "has"} finished ${stops.length} task${stops.length === 1 ? "" : "s"} so far.` : `${who} ${me ? "haven't" : "hasn't"} ticked a task yet. The road is waiting!`}</span>
          </span>
        ) : null}
        <span className={"lane-spider" + (replay ? " noglide" : "")}>
          <span className="lane-tag">{replay ? `${Math.round(pos * 100)}%` : `${where} · ${pct}%`}</span>
          <SideSpider color={colorOf(m.slug)} moving={replay ? !replay.paused : moving} label={`${first(m)}'s spider: at ${where}, ${pct}% of their thread`} />
        </span>
      </div>
    </div>
  );
}

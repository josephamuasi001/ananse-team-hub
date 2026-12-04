/** One colour per member: their spider and their parts on the build map. */
const COLOR: Record<string, string> = { joseph: "#1d6b3c", roland: "#2f62d9", gladys: "#0e9384", wendy: "#c0267a", sadiq: "#d97a00" };
export const colorOf = (slug: string) => COLOR[slug] ?? "#6b5f57";

/*
 * Kweku Ananse, the spider of Akan stories, in two views (our own drawing):
 * SideSpider walks along each member's silk thread on the build lanes;
 * TopSpider climbs the winding thread on the milestones board.
 * The abdomen carries a small kente-style zigzag in gold.
 */

/** Side view, walking right. `moving` makes the legs step (CSS, respects reduced motion). */
export function SideSpider({ color = "#1d6b3c", moving = false, label }: { color?: string; moving?: boolean; label?: string }) {
  const id = "sp" + color.replace(/[^a-z0-9]/gi, "");
  // Legs: [hip x, hip y, knee x, knee y, foot x], all feet on the thread at y = 50.
  const near: [number, number, number, number, number][] = [[70, 34, 86, 14, 100], [66, 36, 78, 18, 86], [60, 37, 56, 18, 48], [56, 36, 40, 16, 30]];
  const far: [number, number, number, number, number][] = [[70, 33, 90, 20, 106], [65, 35, 74, 22, 80], [59, 36, 50, 22, 42], [56, 35, 34, 22, 24]];
  const leg = ([hx, hy, kx, ky, fx]: [number, number, number, number, number], i: number, cls: string) => (
    <path key={cls + i} className={`sp-leg ${cls} ${i % 2 ? "b" : "a"}`} style={{ transformOrigin: `${hx}px ${hy}px` }}
      d={`M${hx} ${hy} Q${kx} ${ky - 6} ${kx} ${ky} L${fx} 50`} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  );
  return (
    <span className={"spider" + (moving ? " moving" : "")} role="img" aria-label={label}>
      <svg viewBox="0 0 120 56" width="120" height="56" aria-hidden="true">
        <defs>
          <radialGradient id={id} cx=".35" cy=".3" r=".8">
            <stop offset="0" stopColor={color} stopOpacity=".75" /><stop offset=".55" stopColor={color} /><stop offset="1" stopColor="#000" stopOpacity=".55" />
          </radialGradient>
        </defs>
        {/* the silk thread it hangs from, back up to the web */}
        <path d="M40 0 V14" stroke="currentColor" strokeWidth="1" opacity=".45" />
        <g className="sp-far" stroke="#0007" strokeWidth="2.4">{far.map((l, i) => leg(l, i, "far"))}</g>
        <g className="sp-body">
          <ellipse cx="40" cy="28" rx="21" ry="15" fill={`url(#${id})`} stroke="#0006" strokeWidth=".8" />
          {/* kente zigzag */}
          <path d="M24 26 l4 -4 l4 4 l4 -4 l4 4 l4 -4 l4 4 l4 -4" fill="none" stroke="#f2b705" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M26 33 h28" stroke="#f2b705" strokeWidth="1.6" strokeDasharray="4 3" />
          <ellipse cx="68" cy="31" rx="11" ry="9" fill={color} stroke="#0006" strokeWidth=".8" />
          <circle cx="75" cy="27" r="2.6" fill="#fff" /><circle cx="76" cy="27" r="1.3" fill="#1c1714" />
          <circle cx="71" cy="25.5" r="1.8" fill="#fff" /><circle cx="71.6" cy="25.5" r=".9" fill="#1c1714" />
          <path d="M78 34 q3 1 2 4 M75 35 q2 2 0 4" stroke="#1c1714" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        </g>
        <g className="sp-near" stroke={color} strokeWidth="3">{near.map((l, i) => leg(l, i, "near"))}</g>
      </svg>
    </span>
  );
}

/** Seen from above, pointing right: eight legs, head at the front. */
export function TopSpider({ color = "#1d6b3c" }: { color?: string }) {
  const legs = [-1, 1].flatMap(side => [[44, 10, 62], [42, 6, 50], [36, 6, 30], [33, 9, 14]].map(([x, spread, fx]) =>
    `M${x} ${17 + side * 3} Q${x + (fx - x) / 2} ${17 + side * (spread + 9)} ${fx} ${17 + side * 15}`));
  return (
    <svg viewBox="0 0 72 34" width="72" height="34" aria-hidden="true">
      <g className="sp-legs" stroke="#1c1714" strokeWidth="2.2" fill="none" strokeLinecap="round">
        {legs.map((d, i) => <path key={i} d={d} />)}
      </g>
      <ellipse cx="24" cy="17" rx="15" ry="11" fill={color} stroke="#0006" strokeWidth=".8" />
      <path d="M13 17 l3.5 -4 l3.5 4 l3.5 -4 l3.5 4 l3.5 -4 l3.5 4" fill="none" stroke="#f2b705" strokeWidth="2" strokeLinejoin="round" />
      <ellipse cx="45" cy="17" rx="8.5" ry="7" fill={color} stroke="#0006" strokeWidth=".8" />
      <circle cx="51" cy="14.5" r="1.8" fill="#fff" /><circle cx="51" cy="19.5" r="1.8" fill="#fff" />
    </svg>
  );
}

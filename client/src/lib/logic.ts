/*
 * Display logic, forked from the Choply team hub.
 * Function bodies are kept as in the reference; shared state is passed in as arguments
 * instead of being read from globals.
 */
import type { GitCounts, GitTargets, Item, Member } from "./types";

/* When each milestone is due (from the server's "due" setting: the handbook and roadmap dates). */
export function targets(due: string[]): string[] {
  return [0,1,2,3,4,5].map(k => due[k] ?? "—");
}

/** The next handbook deadline from today, for the countdown on the Roadmap page. */
export const DEADLINES: [string, string][] = [["M3: baseline & test set","2026-12-17T23:59:00Z"],["Model freeze (model-v1.0)","2026-12-27T23:59:00Z"],["M4: prototype & revision","2027-01-08T23:59:00Z"],["Final package, demo & viva","2027-01-14T08:00:00Z"]];
export function nextDeadline(now = Date.now()): { name: string; days: number; date: Date } | null {
  for (const [name, iso] of DEADLINES) {
    const date = new Date(iso);
    if (date.getTime() > now) return { name, days: Math.ceil((date.getTime() - now) / 86_400_000), date };
  }
  return null;
}

export const VLAB = ["Not started","Watching","Watched ✓"];

export const pctOf = (list: { id: string }[], done: Record<string, boolean>) =>
  list.length ? Math.round(100 * list.filter(i => done[i.id]).length / list.length) : 0;

export const G = (git: Record<string, GitCounts>, id: string): GitCounts =>
  Object.assign({fe:0,be:0,pro:0,prr:0}, git[id] || {});

export const gitOk = (git: Record<string, GitCounts>, id: string, GT: GitTargets) => {
  const g = G(git, id);
  return g.fe >= GT.fe && g.be >= GT.be && g.fe + g.be >= GT.total && g.pro >= GT.pro && g.prr >= GT.prr;
};

/** Share of Git targets met (0–100), as on the member page's third meter. */
export function gitPct(g: GitCounts, GT: GitTargets) {
  const tot = g.fe + g.be;
  const parts = [Math.min(g.fe,GT.fe)/GT.fe, Math.min(g.be,GT.be)/GT.be, Math.min(tot,GT.total)/GT.total, Math.min(g.pro,GT.pro)/GT.pro, Math.min(g.prr,GT.prr)/GT.prr];
  return Math.round(100 * parts.reduce((a,b) => a + b, 0) / parts.length);
}

export const first = (m: Pick<Member, "name">) => m.name.split(" ")[0];

/** Roadmap rows that are grouped into one line with a circle per member. */
export const GROUPED = /Link your Git email|Accept the repo invite|Review and merge a|Open your first code PR|Open your writing PR|Write your own row|Read the whole report|Record your part of the demo|mock viva|Defend your part/;

export type RoadRow = { group: string; items: Item[] } | { item: Item };
export function groupWeek(list: Item[]): RoadRow[] {
  const uniq: RoadRow[] = []; const seen: Record<string, Item[]> = {};
  list.forEach(i => {
    const k = i.t;
    if (GROUPED.test(k)) { if (!seen[k]) { seen[k] = []; uniq.push({ group: k, items: seen[k] }); } seen[k].push(i); }
    else uniq.push({ item: i });
  });
  return uniq;
}

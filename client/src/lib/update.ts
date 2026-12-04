import { useEffect, useRef } from "react";

/** This page's own build: the hashed script name Vite put in index.html (empty in development). */
const ownBuild = () =>
  document.querySelector<HTMLScriptElement>('script[type="module"][src*="/assets/index-"]')?.getAttribute("src")?.replace(/^\//, "") ?? "";

/**
 * Keeps an open hub page up to date. The hub is one page that never reloads by itself, so a tab
 * left open across a deploy would keep running old code (in a meeting: ignoring "you were muted").
 * Every few minutes, and when the tab comes back into view, ask the server which build is live;
 * if it's newer, reload on the next page change, but never in the middle of a call.
 */
export function useAppUpdate(pathname: string, inCall: boolean) {
  const stale = useRef(false);
  useEffect(() => {
    const own = ownBuild();
    if (!own) return;
    const check = () => {
      if (stale.current || document.visibilityState !== "visible") return;
      fetch("/api/version", { cache: "no-store" })
        .then(r => (r.ok ? r.json() : null))
        .then((v: { build?: string } | null) => { if (v?.build && v.build !== own) stale.current = true; })
        .catch(() => {});
    };
    check();
    const t = setInterval(check, 3 * 60_000);
    document.addEventListener("visibilitychange", check);
    return () => { clearInterval(t); document.removeEventListener("visibilitychange", check); };
  }, []);

  // The page changed: if a newer hub is live and you're not in a call, load it now.
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (stale.current && !inCall) location.reload();
  }, [pathname, inCall]);
}

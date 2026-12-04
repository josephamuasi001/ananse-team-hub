import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { MeetingClient } from "./meeting";

/**
 * The meeting you're in, kept above the pages so the call carries on while you browse the hub.
 * On its meeting page the call fills the screen; anywhere else it shrinks to a small floating window.
 */
export interface ActiveCall { client: MeetingClient; room: string; me: { name: string; member?: string } }

interface CallCtx { call: ActiveCall | null; start: (c: ActiveCall) => void; end: () => void }

const Ctx = createContext<CallCtx>({ call: null, start: () => {}, end: () => {} });

export function CallProvider({ children }: { children: ReactNode }) {
  const [call, setCall] = useState<ActiveCall | null>(null);
  const start = useCallback((c: ActiveCall) => setCall(c), []);
  const end = useCallback(() => setCall(null), []);
  const value = useMemo(() => ({ call, start, end }), [call, start, end]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useCall = () => useContext(Ctx);

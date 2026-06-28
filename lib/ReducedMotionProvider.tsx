"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

const Ctx = createContext(false);

export function useReducedMotion() {
  return useContext(Ctx);
}

export default function ReducedMotionProvider({ children }: { children: ReactNode }) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Inject global CSS var so animations can also be gated in pure CSS
  useEffect(() => {
    document.documentElement.setAttribute(
      "data-reduced-motion",
      reduced ? "1" : "0"
    );
  }, [reduced]);

  return <Ctx.Provider value={reduced}>{children}</Ctx.Provider>;
}

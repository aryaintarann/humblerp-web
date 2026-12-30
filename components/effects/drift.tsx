"use client";

import { useEffect, useRef } from "react";

// Lets the emblem drift a few pixels toward the mouse. Translate only, so the logo is never distorted.
export function Drift({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const move = (e: PointerEvent) => {
      ref.current?.style.setProperty("--px", `${(e.clientX / innerWidth - 0.5) * 28}px`);
      ref.current?.style.setProperty("--py", `${(e.clientY / innerHeight - 0.5) * 20}px`);
    };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, []);

  return <div ref={ref} className="drift">{children}</div>;
}

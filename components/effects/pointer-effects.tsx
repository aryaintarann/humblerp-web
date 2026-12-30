"use client";

import { useEffect, useRef } from "react";

// Mouse spotlight, plus a short slash (the cut on the logo's H) wherever you click or tap.
export function Effects() {
  const light = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !light.current) return;
      light.current.style.opacity = "1";
      light.current.style.translate = `${e.clientX}px ${e.clientY}px`;
    };
    const slash = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      const mark = document.createElement("span");
      mark.className = "slash";
      mark.setAttribute("aria-hidden", "true");
      mark.style.left = `${e.clientX}px`;
      mark.style.top = `${e.clientY}px`;
      mark.onanimationend = () => mark.remove();
      document.body.append(mark);
    };
    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerdown", slash, { passive: true });
    return () => {
      removeEventListener("pointermove", move);
      removeEventListener("pointerdown", slash);
    };
  }, []);

  return <div ref={light} className="spotlight" aria-hidden="true" />;
}

"use client";

import { useEffect, useRef } from "react";

/** The glow behind the opening when the lights are off. It follows the mouse. */
export function Torch() {
  const glow = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = glow.current;
    const area = el?.parentElement;
    if (!el || !area || !matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    const move = (event: PointerEvent) => {
      const box = area.getBoundingClientRect();
      el.style.setProperty("--x", `${event.clientX - box.left}px`);
      el.style.setProperty("--y", `${event.clientY - box.top}px`);
    };
    area.addEventListener("pointermove", move);
    return () => area.removeEventListener("pointermove", move);
  }, []);
  return <div ref={glow} aria-hidden className="torch no-print pointer-events-none absolute inset-0" />;
}

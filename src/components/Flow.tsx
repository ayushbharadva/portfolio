"use client";

import { useEffect, useRef, useState } from "react";
import type { Step } from "@/data/content";

/** One request moving through a system, left to right. Checks get their own colour. It plays when it scrolls into view. */
export function Flow({ steps, className = "" }: { steps: Step[]; className?: string }) {
  const list = useRef<HTMLOListElement>(null);
  const [play, setPlay] = useState<boolean>();

  useEffect(() => {
    if (!list.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setPlay(entry.isIntersecting);
        if (entry.isIntersecting) observer.disconnect();
      },
      { threshold: 0.35 },
    );
    observer.observe(list.current);
    return () => observer.disconnect();
  }, []);

  return (
    <ol ref={list} data-play={play} className={`grid grid-cols-[minmax(0,1fr)] gap-x-3 gap-y-6 sm:grid-cols-2 xl:grid-cols-4 ${className}`}>
      {steps.map((step, i) => (
        <li key={step.by + step.text} style={{ "--i": i } as React.CSSProperties}>
          <span aria-hidden className={`step-bar block h-2 rounded-full ${step.by === "Check" ? "bg-[#ffc022]" : "bg-[#ff4a1c]"}`} />
          <div className="step pt-4 xl:pr-4">
            <p className="display text-[1.375rem]">{step.by}</p>
            <p className="mt-1.5 text-[1.0625rem] leading-snug">{step.text}</p>
            {step.code ? <code className="mt-3 inline-block max-w-full rounded-lg bg-inset px-3 py-2 font-mono text-[0.8125rem] leading-5 break-words">{step.code}</code> : null}
          </div>
        </li>
      ))}
    </ol>
  );
}

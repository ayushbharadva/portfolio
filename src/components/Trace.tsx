"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { traces } from "@/data/content";

/** One request through each AI system, step by step. Tabs switch the system; the arrow keys work too. */
export function Trace() {
  const [at, setAt] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const trace = traces[at];

  function steer(event: React.KeyboardEvent) {
    const jump = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!jump) return;
    const next = (at + jump + traces.length) % traces.length;
    setAt(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="plate min-w-0 p-3 sm:p-8">
      <div className="overflow-hidden rounded-2xl bg-surface shadow-[0_24px_60px_-20px_rgb(5_12_50/0.55)]">
        <div role="tablist" aria-label="AI systems" onKeyDown={steer} className="flex gap-1 border-b border-rule p-2">
          {traces.map((t, i) => (
            <button
              key={t.name}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`trace-tab-${i}`}
              aria-selected={i === at}
              aria-controls="trace"
              tabIndex={i === at ? 0 : -1}
              onClick={() => setAt(i)}
              className="min-h-10 flex-1 rounded-lg px-1 text-[0.875rem] font-medium text-muted transition-colors hover:text-fg focus-visible:-outline-offset-2 aria-selected:bg-inset aria-selected:text-fg sm:text-[0.9375rem]"
            >
              {t.name}
            </button>
          ))}
        </div>

        <div role="tabpanel" id="trace" aria-labelledby={`trace-tab-${at}`} key={at} className="p-4 sm:p-6">
          <p className="text-[0.875rem] text-muted">{trace.where}</p>
          <p className="mt-1.5 flex min-h-[3.25rem] items-center text-[1.0625rem] leading-snug font-medium">{trace.input}</p>
          <ol className="mt-4 lg:min-h-[18.5rem]">
            {trace.steps.map((step, i) => {
              const check = step.by === "Check" || step.by === "You";
              return (
                <li key={step.text} className="step relative grid grid-cols-[4.25rem_minmax(0,1fr)] gap-x-3 pb-4" style={{ "--i": i } as React.CSSProperties}>
                  <span className={`flex h-7 items-center justify-center rounded-full text-[0.8125rem] font-medium ${check ? "bg-signal text-on-signal" : "bg-inset text-fg"}`}>{step.by}</span>
                  {i < trace.steps.length - 1 ? <span aria-hidden className="absolute top-8 bottom-1 left-[2.125rem] w-px bg-rule" /> : null}
                  <div className="min-h-11 pt-0.5">
                    <p className="text-[0.9375rem] leading-normal">{step.text}</p>
                    {step.code ? <code className="mt-2 block rounded-md bg-inset px-3 py-2 font-mono text-[0.8125rem] leading-5 break-words">{step.code}</code> : null}
                  </div>
                </li>
              );
            })}
          </ol>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-rule pt-4 text-[0.875rem]">
            <span className="text-muted">Example request, simplified</span>
            <Link href={trace.href} className="link font-medium">
              How {trace.name} works
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

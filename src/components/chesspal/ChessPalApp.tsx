"use client";

import { Fraunces } from "next/font/google";
import { useState } from "react";
import data from "@/data/chesspal-app.json";
import { Icon, Stars } from "./Icon";
import { Heading, Lesson, LESSONS } from "./Lesson";
import { PuzzleTab } from "./PuzzleTab";

// The app's own heading font. It loads only where this phone is shown.
const serif = Fraunces({ variable: "--nf-serif", subsets: ["latin"], weight: "600", preload: false });

/** Two tabs of ChessPal, working, with the app's own lessons, positions and stored replies. */
export function ChessPalApp() {
  const [tab, setTab] = useState<"learn" | "puzzles">("learn");
  const [lesson, setLesson] = useState<number | null>(null);
  const [best, setBest] = useState<number[]>([]); // stars for each finished lesson, in order
  const [returned, setReturned] = useState(false);

  return (
    <figure className="haze haze-warm mt-14 grid grid-cols-[minmax(0,1fr)] items-center gap-x-16 gap-y-8 px-4 py-8 sm:px-10 sm:py-12 lg:mt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:px-14">
      <figcaption>
        <h2 className="display text-[1.625rem] lg:text-[2rem]">Try the app here</h2>
        <p className="mt-3 max-w-[34rem] text-[1.0625rem] text-fg/85">
          Take the first lesson, or open Puzzles and play a wrong move to see what it costs. The lessons, positions and replies are the app&apos;s own, rebuilt to run on this page.
        </p>
      </figcaption>
      <div className={`cp ${serif.variable} mx-auto flex h-[43rem] w-full max-w-[23rem] flex-col overflow-hidden rounded-[2.25rem] border-[7px] border-[#2b3038]`}>
        {lesson !== null ? (
          <Lesson
            key={lesson}
            at={lesson}
            onLeave={() => {
              setReturned(true);
              setLesson(null);
            }}
            onFinish={(stars, goOn) => {
              setBest((now) => Object.assign([...now], { [lesson]: Math.max(now[lesson] ?? 0, stars) }));
              setReturned(true);
              setLesson(goOn ? lesson + 1 : null);
            }}
          />
        ) : (
          <>
            {tab === "learn" ? <Learn best={best} open={setLesson} grab={returned} onReset={() => setBest([])} /> : <PuzzleTab />}
            <nav aria-label="ChessPal" className="grid grid-cols-2 border-t border-(--cp-line) bg-(--cp-card)">
              {(["learn", "puzzles"] as const).map((name) => (
                <button
                  key={name}
                  type="button"
                  aria-current={tab === name ? "page" : undefined}
                  onClick={() => {
                    setReturned(false);
                    setTab(name);
                  }}
                  className={`flex min-h-14 flex-col items-center justify-center gap-0.5 text-[0.75rem] font-semibold focus-visible:!outline-offset-[-4px] ${tab === name ? "text-(--cp-accent)" : "text-(--cp-soft)"}`}
                >
                  <Icon name={name === "learn" ? "cap" : "puzzle"} size={22} />
                  {name === "learn" ? "Learn" : "Puzzles"}
                </button>
              ))}
            </nav>
          </>
        )}
      </div>
    </figure>
  );
}

function Learn({ best, open, grab, onReset }: { best: number[]; open: (lesson: number) => void; grab: boolean; onReset: () => void }) {
  const next = best.length;
  const complete = next === LESSONS.length;
  const total = best.reduce((sum, stars) => sum + stars, 0);
  return (
    <div className="min-h-0 flex-1 overflow-y-auto px-4 pt-5 pb-4">
      <div className="flex items-center justify-between">
        <Heading grab={grab} className="cp-title text-[1.75rem]">
          Learn
        </Heading>
        <span role="img" aria-label={`${total} stars earned`} className="flex items-center gap-1.5 rounded-full bg-(--cp-quiet) px-3 py-1 text-[0.875rem] font-semibold text-(--cp-soft)">
          <Icon name="star" size={15} filled={total > 0} /> {total}
        </span>
      </div>
      <p className="mt-0.5 text-[0.9375rem] text-(--cp-soft)">From the rules to advanced play.</p>

      <div className="mt-4 rounded-[1.25rem] bg-(--cp-hero) p-4 text-(--cp-on-hero)">
        <p className="flex items-center gap-1.5 text-[0.8125rem] font-semibold text-(--cp-hero-accent)">
          <Icon name="cap" size={16} /> {data.unit}
        </p>
        <p className="cp-title mt-2 text-[1.5rem] leading-tight">{complete ? "First unit done" : LESSONS[next].title}</p>
        <p className="mt-1 text-[0.875rem] text-(--cp-on-hero-soft)">{complete ? `${data.total - LESSONS.length} more lessons are in the app.` : `Lesson ${next + 1} of ${data.total}`}</p>
        <button type="button" onClick={() => (complete ? onReset() : open(next))} className="cp-btn cp-btn-brass mt-4">
          {complete ? null : <Icon name="play" size={16} />} {complete ? "Start again" : "Start"}
        </button>
      </div>

      <p className="mt-5 text-[0.8125rem] font-semibold text-(--cp-accent)">Section 1</p>
      <p className="cp-title text-[1.1875rem]">{data.section.title}</p>
      <div className="mt-3 rounded-[1.25rem] bg-(--cp-card) p-4 shadow-[0_1px_2px_rgb(27_29_36/0.05)]">
        <p className="flex justify-between font-semibold">
          {data.unit}
          <span className="text-[0.875rem] font-normal text-(--cp-soft)">
            {next} / {LESSONS.length}
          </span>
        </p>
        <ol className="mt-3">
          {LESSONS.map(({ id, title }, i) => {
            const state = i < next ? "done" : i === next ? "next" : "locked";
            return (
              <li key={id} className="relative pb-3 last:pb-0">
                {i < LESSONS.length - 1 ? <span aria-hidden className={`absolute top-5 bottom-0 left-[1.1875rem] w-0.5 ${state === "done" ? "bg-(--cp-brass)" : "bg-(--cp-line)"}`} /> : null}
                <button type="button" disabled={state === "locked"} onClick={() => open(i)} className="relative flex w-full items-center gap-3 text-left">
                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${state === "done" ? "bg-(--cp-good-bg) text-(--cp-good)" : state === "next" ? "bg-(--cp-primary) text-(--cp-on-primary)" : "bg-(--cp-quiet) text-(--cp-soft)"}`}
                  >
                    <Icon name={state === "done" ? "check" : state === "next" ? "play" : "lock"} size={16} filled={state === "next"} />
                  </span>
                  <span>
                    <span className={`block text-[0.75rem] font-semibold ${state === "next" ? "text-(--cp-accent)" : "text-(--cp-soft)"}`}>{state === "next" ? "Up next" : `Lesson ${i + 1}`}</span>
                    <span className={`block text-[0.9375rem] leading-snug font-semibold ${state === "locked" ? "text-(--cp-soft)" : ""}`}>{title}</span>
                    {state === "locked" ? <span className="sr-only">, locked</span> : null}
                    {state === "done" ? <Stars earned={best[i]} /> : null}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

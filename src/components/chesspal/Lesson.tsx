"use client";

import { useEffect, useRef, useState } from "react";
import data from "@/data/chesspal-app.json";
import { Board, on } from "../figures/Board";
import { play, readFen } from "../figures/chess";
import { Icon, Stars } from "./Icon";
import { ALL_PIECES } from "./pieces";

export type Step = {
  kind: string;
  text?: string;
  prompt?: string;
  fen?: string;
  marks?: string[];
  arrows?: string[][];
  check?: string;
  options?: string[];
  answer?: number;
  answers?: string[];
  line?: string[];
  legal?: string[];
  hint?: string;
  explanation?: string;
};
export const LESSONS: { id: string; title: string; steps: Step[] }[] = data.lessons;

/** No slips give three stars, one or two give two, more give one: the app's own rule. */
export const starsFor = (slips: number) => (slips === 0 ? 3 : slips <= 2 ? 2 : 1);

/** The heading of a new screen takes the focus, so keyboard and screen reader users land on it. */
export function Heading({ children, className = "", grab = true }: { children: React.ReactNode; className?: string; grab?: boolean }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (grab) ref.current?.focus({ preventScroll: true });
  }, [grab]);
  return (
    <h3 ref={ref} tabIndex={-1} className={`outline-none! ${className}`}>
      {children}
    </h3>
  );
}

export function Lesson({ at, onLeave, onFinish }: { at: number; onLeave: () => void; onFinish: (stars: number, goOn: boolean) => void }) {
  const lesson = LESSONS[at];
  const [index, setIndex] = useState(0);
  const [slips, setSlips] = useState(0);
  const [solved, setSolved] = useState(false);
  const step = lesson.steps[index];

  if (!step) {
    const stars = starsFor(slips);
    const next = LESSONS[at + 1];
    return (
      <div className="flex flex-1 flex-col p-4">
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <Stars earned={stars} size={40} />
          <Heading className="cp-title mt-5 text-[2rem]">{stars === 3 ? "Perfect!" : stars === 2 ? "Well done!" : "Lesson complete"}</Heading>
          <p className="mt-2 text-(--cp-soft)">{lesson.title}</p>
          {stars < 3 ? <p className="mt-3 text-[0.875rem] text-(--cp-soft)">Play it again without mistakes for three stars.</p> : null}
        </div>
        <div className="space-y-2.5">
          {next ? (
            <button type="button" className="cp-btn" onClick={() => onFinish(stars, true)}>
              Next lesson
            </button>
          ) : null}
          <button type="button" className={`cp-btn ${next ? "cp-btn-plain" : ""}`} onClick={() => onFinish(stars, false)}>
            Done
          </button>
        </div>
      </div>
    );
  }

  const done = solved || step.kind === "read";
  const View = { choice: Choice, tap: Tap, move: Move }[step.kind];
  return (
    <>
      <div className="flex items-center gap-2 px-2 pt-3">
        <button type="button" onClick={onLeave} aria-label="Leave the lesson" className="grid h-10 w-10 place-items-center rounded-full">
          <Icon name="back" />
        </button>
        <p className="font-semibold">{lesson.title}</p>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-4 pt-2 pb-3">
        <p className="text-[0.8125rem] font-semibold text-(--cp-accent)">{data.unit}</p>
        <div role="img" aria-label={`Step ${index + 1} of ${lesson.steps.length}`} className="mt-2 flex gap-1">
          {lesson.steps.map((_, i) => (
            <span key={i} className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${i <= index ? "bg-(--cp-brass)" : "bg-(--cp-quiet)"}`} />
          ))}
        </div>
        <div key={index} className="cp-in mt-4">
          <Heading className="text-[1.0625rem] leading-snug font-semibold">{step.text ?? step.prompt}</Heading>
          {View ? (
            <View step={step} done={done} onSlip={() => setSlips((n) => n + 1)} onSolve={() => setSolved(true)} />
          ) : (
            <Board pieces={readFen(step.fen!)} art={ALL_PIECES} marks={step.marks} arrow={step.arrows?.[0]} check={step.check} coords className="mt-3 rounded-xl" />
          )}
        </div>
      </div>
      <div className="flex min-h-[4.75rem] flex-col justify-end gap-2.5 px-4 pt-1 pb-4">
        <p aria-live="polite" className="flex items-start gap-2 text-[0.875rem] leading-snug font-semibold text-(--cp-good)">
          {solved ? (
            <>
              <Icon name="check" size={18} /> {step.explanation}
            </>
          ) : null}
        </p>
        {done ? (
          <button
            type="button"
            className="cp-btn"
            onClick={() => {
              setIndex(index + 1);
              setSolved(false);
            }}
          >
            {index === lesson.steps.length - 1 ? "Finish" : "Continue"}
          </button>
        ) : null}
      </div>
    </>
  );
}

type StepProps = { step: Step; done: boolean; onSlip: () => void; onSolve: () => void };

const turn = (fen: string) => fen.split(" ")[1] as "w" | "b";

function Note({ children }: { children?: React.ReactNode }) {
  return (
    <p aria-live="polite" className="mt-2 min-h-[1.5em] text-[0.875rem] font-semibold text-(--cp-soft)">
      {children}
    </p>
  );
}

function Choice({ step, done, onSlip, onSolve }: StepProps) {
  const [wrong, setWrong] = useState<number[]>([]);
  return (
    <>
      {step.fen ? <Board pieces={readFen(step.fen)} art={ALL_PIECES} view={turn(step.fen)} coords className="mx-auto mt-3 max-w-[16rem] rounded-xl" /> : null}
      <div className="mt-3 space-y-2">
        {step.options!.map((option, i) => {
          const missed = wrong.includes(i);
          const right = done && i === step.answer;
          return (
            <button
              key={option}
              type="button"
              aria-disabled={done || missed}
              onClick={() => {
                if (done || missed) return;
                if (i === step.answer) return onSolve();
                setWrong([...wrong, i]);
                onSlip();
              }}
              className={`flex min-h-12 w-full items-center justify-between gap-2 rounded-[0.875rem] border-[1.5px] px-4 py-2 text-left font-semibold ${
                missed ? "border-(--cp-bad) bg-(--cp-bad-bg) text-(--cp-bad)" : right ? "border-(--cp-good) bg-(--cp-good-bg) text-(--cp-good)" : "border-(--cp-line) bg-(--cp-card)"
              }`}
            >
              {option}
              {missed ? <Icon name="x" /> : right ? <Icon name="check" /> : null}
              {missed ? <span className="sr-only">Wrong answer</span> : right ? <span className="sr-only">Right answer</span> : null}
            </button>
          );
        })}
      </div>
    </>
  );
}

function Tap({ step, done, onSlip, onSolve }: StepProps) {
  const answers = step.answers!;
  const [found, setFound] = useState<string[]>([]);
  const [wrong, setWrong] = useState<string>();
  return (
    <>
      <Board
        pieces={readFen(step.fen!)}
        art={ALL_PIECES}
        view={turn(step.fen!)}
        marks={step.marks}
        check={step.check}
        found={found}
        wrong={wrong}
        coords
        className="mt-3 rounded-xl"
        onSquare={(square) => {
          if (done || found.includes(square)) return;
          if (!answers.includes(square)) {
            setWrong(square);
            return onSlip();
          }
          setWrong(undefined);
          setFound([...found, square]);
          if (found.length + 1 === answers.length) onSolve();
        }}
      />
      <Note>
        {wrong ? `That is ${wrong}. ` : ""}
        {answers.length > 1 ? `${found.length} of ${answers.length} found` : ""}
      </Note>
    </>
  );
}

function Move({ step, done, onSlip, onSolve }: StepProps) {
  const [board, setBoard] = useState(() => readFen(step.fen!));
  const [picked, setPicked] = useState<string | null>(null);
  const [last, setLast] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const side = turn(step.fen!);
  const targets = picked ? step.legal!.filter((m) => m.startsWith(picked)).map((m) => m.slice(2)) : [];

  function select(square: string) {
    if (done) return;
    if (!picked || !targets.includes(square)) return setPicked(on(board, square)?.kind[0] === side && square !== picked ? square : null);
    setPicked(null);
    if (picked + square !== step.line![0]) {
      setNote("Not that one. Try again.");
      return onSlip();
    }
    setBoard(play(board, picked + square));
    setLast([picked, square]);
    setNote("");
    onSolve();
  }

  return (
    <>
      <Board pieces={board} art={ALL_PIECES} view={side} start={step.line![0].slice(0, 2)} onSquare={select} picked={picked} targets={targets} last={last} coords className="mt-3 rounded-xl" />
      <Note>{note}</Note>
      {!done && note !== step.hint ? (
        <button
          type="button"
          className="cp-btn cp-btn-plain mt-1"
          onClick={() => {
            setNote(step.hint!);
            onSlip();
          }}
        >
          <Icon name="bulb" size={18} /> Hint
        </button>
      ) : null}
    </>
  );
}

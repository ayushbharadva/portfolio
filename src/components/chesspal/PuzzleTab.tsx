"use client";

import { useEffect, useRef, useState } from "react";
import data from "@/data/chesspal-app.json";
import { Board, on } from "../figures/Board";
import { play, readFen } from "../figures/chess";
import { Icon } from "./Icon";
import { Heading } from "./Lesson";
import { ALL_PIECES } from "./pieces";

const { puzzle } = data;
const START = readFen(puzzle.fen);
// Every legal wrong move, with the reply and the sentence the app shows for it.
const WRONG = new Map(Object.entries(puzzle.wrong));
const LEGAL = [puzzle.answer, ...WRONG.keys()];

type Phase = "solve" | "waiting" | "wrong" | "solved";

export function PuzzleTab() {
  const [board, setBoard] = useState(START);
  const [picked, setPicked] = useState<string | null>(null);
  const [last, setLast] = useState("");
  const [check, setCheck] = useState<string | null>(null);
  const [phase, setPhase] = useState<Phase>("solve");
  const [reason, setReason] = useState("");
  const [hints, setHints] = useState(0);
  const [helped, setHelped] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const targets = picked ? LEGAL.filter((m) => m.startsWith(picked)).map((m) => m.slice(2)) : [];

  function select(square: string) {
    if (phase !== "solve") return;
    if (!picked || !targets.includes(square)) return setPicked(on(board, square)?.kind[0] === "b" && square !== picked ? square : null);
    const move = picked + square;
    const after = play(board, move);
    setPicked(null);
    setBoard(after);
    setLast(move);
    if (move === puzzle.answer) {
      setCheck(puzzle.mated!);
      return setPhase("solved");
    }
    const { reply, text, checks } = WRONG.get(move)!;
    setHelped(true);
    setReason(text);
    setCheck(checks[0]);
    setPhase("waiting");
    timer.current = setTimeout(() => {
      setBoard(play(after, reply));
      setLast(reply);
      setCheck(checks[1]);
      setPhase("wrong");
    }, 700);
  }

  function reset() {
    setBoard(START);
    setLast("");
    setCheck(null);
    setPhase("solve");
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-4 pt-5 pb-4">
      <p className="flex justify-between text-[0.8125rem] font-semibold text-(--cp-soft)">
        <span>Puzzle {puzzle.id}</span>
        <span>Black to move</span>
      </p>
      <Heading grab={false} className="cp-title mt-1 text-[1.375rem]">
        {puzzle.goal}
      </Heading>
      <Board
        pieces={board}
        art={ALL_PIECES}
        view="b"
        start="b8"
        onSquare={select}
        picked={picked}
        targets={targets}
        last={last ? [last.slice(0, 2), last.slice(2)] : []}
        wrong={phase === "wrong" ? last.slice(2) : undefined}
        check={check}
        coords
        className="mt-3 shrink-0 rounded-xl"
      />
      <div aria-live="polite" className="mt-3">
        {phase === "wrong" ? (
          <Card tone="bad" icon="x" title="Not quite.">
            {reason}
          </Card>
        ) : phase === "solved" ? (
          <Card tone="good" icon="check" title={helped ? "Solved with help" : "Correct!"}>
            {puzzle.explanation}
          </Card>
        ) : phase === "solve" && hints ? (
          <Card tone="hint" icon="bulb" title={`Hint ${hints}`}>
            {puzzle.hints[hints - 1]}
          </Card>
        ) : null}
      </div>
      <div className="mt-auto pt-3">
        {phase === "wrong" ? (
          <button type="button" className="cp-btn" onClick={reset}>
            Take it back
          </button>
        ) : phase === "solved" ? (
          <button
            type="button"
            className="cp-btn"
            onClick={() => {
              reset();
              setHints(0);
              setHelped(false);
            }}
          >
            Play it again
          </button>
        ) : phase === "solve" && hints < puzzle.hints.length ? (
          <button
            type="button"
            className="cp-btn cp-btn-plain"
            onClick={() => {
              setHints(hints + 1);
              setHelped(true);
            }}
          >
            <Icon name="bulb" size={18} /> {hints ? "Another hint" : "Hint"}
          </button>
        ) : null}
      </div>
    </div>
  );
}

const TONES = {
  bad: "bg-(--cp-bad-bg) text-(--cp-bad)",
  good: "bg-(--cp-good-bg) text-(--cp-good)",
  hint: "bg-(--cp-hint-bg) text-(--cp-accent)",
};

function Card({ tone, icon, title, children }: { tone: keyof typeof TONES; icon: "x" | "check" | "bulb"; title: string; children: React.ReactNode }) {
  return (
    <div className={`cp-in flex gap-3 rounded-2xl p-3.5 text-[0.9375rem] leading-snug ${TONES[tone]}`}>
      <Icon name={icon} size={22} />
      <div>
        <p className="font-semibold">{title}</p>
        <p className="mt-0.5 text-(--cp-text)">{children}</p>
      </div>
    </div>
  );
}

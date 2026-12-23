"use client";

import { useEffect, useRef, useState } from "react";
import puzzle from "@/data/chess-puzzle.json";
import { Board, kindOf, on } from "./Board";
import { play, START } from "./chess";
import { PIECES } from "./pieces";

// Each token is a wrong move, the reply that punishes it, and a letter for the reason.
const replies = puzzle.refutations.map((line) => new Map(line.split(" ").map((t) => [t.slice(0, 4), { reply: t.slice(4, 8), reason: t[8] }])));

const PROMPT = "You play White. Pick a piece, then the square to move it to.";
type Phase = "ready" | "watching" | "wrong" | "solved";

export function Puzzle() {
  const [board, setBoard] = useState(START);
  const [step, setStep] = useState(0); // 0 or 2: which of White's two moves comes next
  const [picked, setPicked] = useState<string | null>(null);
  const [last, setLast] = useState<string | null>(null);
  const [phase, setPhase] = useState<Phase>("ready");
  const [text, setText] = useState(PROMPT);
  const [hints, setHints] = useState(0);
  const before = useRef(START);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const answer = puzzle.moves[step];
  const wrong = replies[step / 2];
  const moves = [answer, ...wrong.keys()]; // every legal move, as the app stores them
  const targets = picked ? moves.filter((m) => m.startsWith(picked)).map((m) => m.slice(2)) : [];

  const later = (then: () => void) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(then, 650);
  };

  function select(square: string) {
    if (phase !== "ready") return;
    if (picked && targets.includes(square)) return move(picked + square);
    setPicked(on(board, square)?.kind[0] === "w" && square !== picked ? square : null);
  }

  function move(uci: string) {
    before.current = board;
    const after = play(board, uci);
    setBoard(after);
    setLast(uci);
    setPicked(null);

    if (uci === answer && step === 2) {
      setPhase("solved");
      setText(puzzle.explanation);
    } else if (uci === answer) {
      setPhase("watching");
      setText("Yes. The knight attacks the king and the queen, and the king has to deal with it.");
      later(() => {
        setBoard(play(after, puzzle.moves[1]));
        setLast(puzzle.moves[1]);
        setStep(2);
        setHints(0);
        setPhase("ready");
        setText("Black took one threat away. Take the other.");
      });
    } else {
      const { reply, reason } = wrong.get(uci)!;
      const lost = on(after, reply.slice(2));
      setPhase("watching");
      setText("Here is Black's reply.");
      later(() => {
        setBoard(play(after, reply));
        setLast(reply);
        setPhase("wrong");
        setText(reason === "c" && lost ? `Black takes your ${kindOf(lost)} on ${reply.slice(2)}.` : `Black is safe now. ${puzzle.hints[0]}`);
      });
    }
  }

  function takeBack() {
    setBoard(before.current);
    setLast(null);
    setPhase("ready");
    setText(step ? "Try again. The queen is still there." : "Try again. " + puzzle.hints[0]);
  }

  function restart() {
    clearTimeout(timer.current);
    setBoard(START);
    setStep(0);
    setPicked(null);
    setLast(null);
    setHints(0);
    setPhase("ready");
    setText(PROMPT);
  }

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 @2xl:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)] @5xl:grid-cols-[minmax(0,36rem)_minmax(0,1fr)] @2xl:items-center @2xl:gap-10">
      <Board
        pieces={board}
        art={PIECES}
        start="e8"
        onSquare={select}
        picked={picked}
        targets={targets}
        last={last ? [last.slice(0, 2), last.slice(2)] : []}
        className="max-w-[36rem] rounded-xl"
      />

      <div>
        <h3 className="display text-2xl">{phase === "solved" ? "You won the queen" : puzzle.goal}</h3>
        <p aria-live="polite" className="mt-3 max-w-[44ch] text-[1.125rem] @2xl:min-h-[5.5em]">
          {text}
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {phase === "wrong" ? (
            <button type="button" className="btn btn-solid" onClick={takeBack}>
              Take it back
            </button>
          ) : null}
          {phase === "ready" && step === 0 && hints < puzzle.hints.length ? (
            <button
              type="button"
              className="btn btn-line"
              onClick={() => {
                setText(`${puzzle.hints[hints]}${/[.!?]$/.test(puzzle.hints[hints]) ? "" : "."}`);
                setHints(hints + 1);
              }}
            >
              {hints ? "Another hint" : "Give me a hint"}
            </button>
          ) : null}
          {phase === "solved" ? (
            <button type="button" className="btn btn-solid" onClick={restart}>
              Play it again
            </button>
          ) : null}
        </div>
        <p className="mt-6 max-w-[44ch] text-[0.9375rem] opacity-80">
          This position has {wrong.size} legal wrong moves. Each one has its own stored reply, so try a bad move and see what it costs.
        </p>
      </div>
    </div>
  );
}

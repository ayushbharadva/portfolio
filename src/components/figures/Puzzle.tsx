"use client";

import { useEffect, useRef, useState } from "react";
import puzzle from "@/data/chess-puzzle.json";
import { PIECES } from "./pieces";

type Piece = { id: number; kind: string; square: string };

const NAMES: Record<string, string> = { K: "king", Q: "queen", R: "rook", B: "bishop", N: "knight", P: "pawn" };
const FILES = "abcdefgh";
const SQUARES = [..."87654321"].flatMap((rank) => [...FILES].map((file) => file + rank));

function readFen(fen: string): Piece[] {
  const pieces: Piece[] = [];
  let at = 0;
  for (const c of fen.split(" ")[0]) {
    if (c === "/") continue;
    if (/\d/.test(c)) at += Number(c);
    else pieces.push({ id: pieces.length, kind: (c === c.toUpperCase() ? "w" : "b") + c.toUpperCase(), square: SQUARES[at++] });
  }
  return pieces;
}

const play = (pieces: Piece[], move: string) =>
  pieces.filter((p) => p.square !== move.slice(2, 4)).map((p) => (p.square === move.slice(0, 2) ? { ...p, square: move.slice(2, 4) } : p));
const on = (pieces: Piece[], square: string) => pieces.find((p) => p.square === square);
const nameOf = (piece: Piece) => `${piece.kind[0] === "w" ? "white" : "black"} ${NAMES[piece.kind[1]]}`;

// Each token is a wrong move, the reply that punishes it, and a letter for the reason.
const replies = puzzle.refutations.map((line) => new Map(line.split(" ").map((t) => [t.slice(0, 4), { reply: t.slice(4, 8), reason: t[8] }])));

const START = readFen(puzzle.fen);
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
  const [cursor, setCursor] = useState("e8");
  const before = useRef(START);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const grid = useRef<HTMLDivElement>(null);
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
    setCursor(square);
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
        setText(reason === "c" && lost ? `Black takes your ${NAMES[lost.kind[1]]} on ${reply.slice(2)}.` : `Black is safe now. ${puzzle.hints[0]}`);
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

  function steer(event: React.KeyboardEvent) {
    const jump = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -8, ArrowDown: 8 }[event.key];
    if (!jump) return;
    event.preventDefault();
    const from = SQUARES.indexOf(cursor);
    if (Math.abs(jump) === 1 && Math.floor(from / 8) !== Math.floor((from + jump) / 8)) return;
    const to = SQUARES[from + jump];
    if (!to) return;
    setCursor(to);
    grid.current?.querySelector<HTMLElement>(`[data-square="${to}"]`)?.focus();
  }

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 @2xl:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)] @5xl:grid-cols-[minmax(0,36rem)_minmax(0,1fr)] @2xl:items-center @2xl:gap-10">
      <div ref={grid} role="group" aria-label="Chess board. Use the arrow keys to move between squares." onKeyDown={steer} className="relative aspect-square w-full max-w-[36rem] overflow-hidden rounded-xl select-none">
        <div className="grid h-full grid-cols-8">
          {SQUARES.map((square, i) => {
            const dark = (i + Math.floor(i / 8)) % 2 === 1;
            const piece = on(board, square);
            const target = targets.includes(square);
            const marked = picked === square || last?.slice(0, 2) === square || last?.slice(2) === square;
            return (
              <button
                key={square}
                type="button"
                data-square={square}
                tabIndex={square === cursor ? 0 : -1}
                onClick={() => select(square)}
                aria-label={`${square}${piece ? `, ${nameOf(piece)}` : ""}${target ? ", can move here" : ""}`}
                aria-pressed={picked === square}
                className={`relative aspect-square focus-visible:z-10 focus-visible:!rounded-none focus-visible:!outline-offset-[-4px] ${marked ? (dark ? "bg-[#e8a800]" : "bg-[#ffd75e]") : dark ? "bg-[#e8764b]" : "bg-[#ffe9dd]"}`}
              >
                {target ? <span className={`absolute inset-0 m-auto rounded-full ${piece ? "h-[88%] w-[88%] border-[5px] border-[#1d0a1f]/60" : "h-[30%] w-[30%] bg-[#1d0a1f]/45"}`} /> : null}
              </button>
            );
          })}
        </div>
        {board.map((piece) => {
          const at = SQUARES.indexOf(piece.square);
          return (
            <span
              key={piece.id}
              aria-hidden
              className="pointer-events-none absolute top-0 left-0 h-1/8 w-1/8 p-[1%] transition-transform duration-300 ease-out motion-reduce:transition-none [&_svg]:h-full [&_svg]:w-full"
              style={{ transform: `translate(${(at % 8) * 100}%, ${Math.floor(at / 8) * 100}%)` }}
              dangerouslySetInnerHTML={{ __html: PIECES[piece.kind] }}
            />
          );
        })}
      </div>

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

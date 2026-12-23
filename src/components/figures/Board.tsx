"use client";

import { useRef, useState } from "react";
import { isDark, SQUARES, type Piece } from "./chess";

const NAMES: Record<string, string> = { K: "king", Q: "queen", R: "rook", B: "bishop", N: "knight", P: "pawn" };
export const kindOf = (piece: Piece) => NAMES[piece.kind[1]];
export const on = (pieces: Piece[], square: string) => pieces.find((p) => p.square === square);

type Props = {
  pieces: Piece[];
  art: Record<string, string>;
  /** Whose side is at the bottom. */
  view?: "w" | "b";
  /** Without this the board is a picture of a position. */
  onSquare?: (square: string) => void;
  start?: string;
  picked?: string | null;
  targets?: string[];
  /** The squares of the last move. */
  last?: string[];
  marks?: string[];
  found?: string[];
  wrong?: string;
  check?: string | null;
  arrow?: string[];
  coords?: boolean;
  className?: string;
};

/** A chess board that works by mouse, touch and arrow keys. Its colours are set in globals.css. */
export function Board({ pieces, art, view = "w", onSquare, start, picked, targets = [], last = [], marks = [], found = [], wrong, check, arrow, coords, className = "" }: Props) {
  const order = view === "w" ? SQUARES : [...SQUARES].reverse();
  const [cursor, setCursor] = useState(start ?? order[0]);
  const grid = useRef<HTMLDivElement>(null);

  function steer(event: React.KeyboardEvent) {
    const jump = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -8, ArrowDown: 8 }[event.key];
    if (!jump) return;
    event.preventDefault();
    const from = order.indexOf(cursor);
    if (Math.abs(jump) === 1 && Math.floor(from / 8) !== Math.floor((from + jump) / 8)) return;
    const to = order[from + jump];
    if (!to) return;
    setCursor(to);
    grid.current?.querySelector<HTMLElement>(`[data-square="${to}"]`)?.focus();
  }

  const spot = (square: string) => ({ x: order.indexOf(square) % 8, y: Math.floor(order.indexOf(square) / 8) });
  const say = (piece: Piece) => `${piece.kind[0] === "w" ? "white" : "black"} ${kindOf(piece)}`;

  return (
    <div
      ref={grid}
      {...(onSquare
        ? { role: "group", "aria-label": "Chess board. Use the arrow keys to move between squares.", onKeyDown: steer }
        : { role: "img", "aria-label": pieces.length ? `Chess board: ${pieces.map((p) => `${say(p)} ${p.square}`).join(", ")}` : `Empty chess board${marks.length ? `, with ${marks.join(", ")} marked` : ""}` })}
      className={`board relative aspect-square w-full overflow-hidden select-none ${className}`}
    >
      <div className="grid h-full grid-cols-8">
        {order.map((square, i) => {
          const dark = isDark(i);
          const piece = on(pieces, square);
          const target = targets.includes(square);
          const lit = picked === square || last.includes(square);
          const tint = found.includes(square) ? "var(--sq-found)" : wrong === square ? "var(--sq-wrong)" : check === square ? "var(--sq-check)" : marks.includes(square) ? "var(--sq-mark)" : null;
          const style = { background: `var(--sq-${dark ? "dark" : "light"}${lit ? "-on" : ""})` };
          const inside = (
            <>
              {tint ? <span className="absolute inset-0" style={{ background: tint }} /> : null}
              {target ? <span className={`absolute inset-0 m-auto rounded-full ${piece ? "h-[88%] w-[88%] border-[5px] border-[#23272e]/60" : "h-[30%] w-[30%] bg-[#23272e]/45"}`} /> : null}
              {coords && i % 8 === 0 ? <span className="absolute top-0.5 left-1 text-[0.5625rem] leading-none font-semibold" style={{ color: `var(--sq-label-${dark ? "dark" : "light"})` }}>{square[1]}</span> : null}
              {coords && i > 55 ? <span className="absolute right-1 bottom-0.5 text-[0.5625rem] leading-none font-semibold" style={{ color: `var(--sq-label-${dark ? "dark" : "light"})` }}>{square[0]}</span> : null}
            </>
          );
          if (!onSquare) return <span key={square} className="relative aspect-square" style={style}>{inside}</span>;
          return (
            <button
              key={square}
              type="button"
              data-square={square}
              tabIndex={square === cursor ? 0 : -1}
              onClick={() => {
                setCursor(square);
                onSquare(square);
              }}
              aria-label={`${square}${piece ? `, ${say(piece)}` : ""}${target ? ", can move here" : ""}${found.includes(square) ? ", found" : ""}`}
              aria-pressed={picked === square}
              className="relative aspect-square focus-visible:z-10 focus-visible:!rounded-none focus-visible:!outline-offset-[-4px]"
              style={style}
            >
              {inside}
            </button>
          );
        })}
      </div>
      {pieces.map((piece) => {
        const { x, y } = spot(piece.square);
        return (
          <span
            key={piece.id}
            aria-hidden
            className="pointer-events-none absolute top-0 left-0 h-1/8 w-1/8 p-[1%] transition-transform duration-300 ease-out motion-reduce:transition-none [&_svg]:h-full [&_svg]:w-full"
            style={{ transform: `translate(${x * 100}%, ${y * 100}%)` }}
            dangerouslySetInnerHTML={{ __html: art[piece.kind] }}
          />
        );
      })}
      {arrow ? <Arrow from={spot(arrow[0])} to={spot(arrow[1])} /> : null}
    </div>
  );
}

function Arrow({ from, to }: { from: { x: number; y: number }; to: { x: number; y: number } }) {
  const length = Math.hypot(to.x - from.x, to.y - from.y);
  const angle = (Math.atan2(to.y - from.y, to.x - from.x) * 180) / Math.PI;
  return (
    <svg aria-hidden viewBox="0 0 8 8" className="pointer-events-none absolute inset-0 h-full w-full" fill="var(--sq-arrow)">
      <path transform={`translate(${from.x + 0.5} ${from.y + 0.5}) rotate(${angle})`} d={`M0-.08H${length - 0.4}V-.24L${length} 0 ${length - 0.4} .24V.08H0Z`} />
    </svg>
  );
}

import puzzle from "@/data/chess-puzzle.json";

export type Piece = { id: number; kind: string; square: string };

export const FILES = "abcdefgh";
export const SQUARES = [..."87654321"].flatMap((rank) => [...FILES].map((file) => file + rank));
export const isDark = (at: number) => (at + Math.floor(at / 8)) % 2 === 1;

export function readFen(fen: string): Piece[] {
  const pieces: Piece[] = [];
  let at = 0;
  for (const c of fen.split(" ")[0]) {
    if (c === "/") continue;
    if (/\d/.test(c)) at += Number(c);
    else pieces.push({ id: pieces.length, kind: (c === c.toUpperCase() ? "w" : "b") + c.toUpperCase(), square: SQUARES[at++] });
  }
  return pieces;
}

export const play = (pieces: Piece[], move: string) =>
  pieces.filter((p) => p.square !== move.slice(2, 4)).map((p) => (p.square === move.slice(0, 2) ? { ...p, square: move.slice(2, 4) } : p));

export const START = readFen(puzzle.fen);

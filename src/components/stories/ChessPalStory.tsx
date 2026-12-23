import { isDark, play, SQUARES, START } from "../figures/chess";
import { PIECES } from "../figures/pieces";

// One wrong move from the puzzle's stored list, Black's stored reply to it, and the solution.
const WRONG = "g1e1";
const REPLY = "e4e1";
const RIGHT = "e8f6";

const afterWrong = play(START, WRONG);
const afterReply = play(afterWrong, REPLY);
const STAGES = [
  { board: afterWrong, marks: [WRONG.slice(0, 2), WRONG.slice(2)], head: "Find the fork", line: "Rook to e1, attacking the queen." },
  { board: afterReply, marks: [REPLY.slice(0, 2), REPLY.slice(2)], head: "Not quite", line: "Black takes your rook on e1." },
  { board: afterReply, marks: [REPLY.slice(0, 2), REPLY.slice(2)], head: "Not quite", line: "Black takes your rook on e1." },
  { board: play(START, RIGHT), marks: [RIGHT.slice(0, 2), RIGHT.slice(2)], attacked: ["d7", "e4"], head: "That's the fork", line: "The knight attacks the king and the queen." },
];

/** The app at each stage of the story, with a position and reply from its real data. */
export function ChessPalStory({ stage }: { stage: number }) {
  const { board, marks, attacked = [], head, line } = STAGES[stage];
  const lookup = stage === 2;
  return (
    <div className="flex h-full items-center justify-center gap-4 sm:gap-8">
      <div className={`window w-full max-w-[21rem] shrink rounded-[1.6rem]! border-[5px] border-[#2b3038] p-4 transition-transform duration-700 sm:p-5 ${lookup ? "" : "xl:translate-x-32"}`}>
        <p className="flex justify-between text-[0.8125rem] text-muted">
          <span>Puzzle 02NG1</span>
          <span>White to move</span>
        </p>
        <div className="relative mt-3 aspect-square w-full overflow-hidden rounded-lg">
          <div className="grid h-full grid-cols-8">
            {SQUARES.map((square, i) => (
              <span
                key={square}
                className={`relative transition-colors duration-500 ${marks.includes(square) ? (isDark(i) ? "bg-[#c5a469]" : "bg-[#ecd9a8]") : isDark(i) ? "bg-[#8fa3b8]" : "bg-[#e6ebf0]"}`}
              >
                {attacked.includes(square) ? <span className="absolute inset-[6%] rounded-full border-[3px] border-[#96463f]" /> : null}
              </span>
            ))}
          </div>
          {START.map(({ id, kind }) => {
            const now = board.find((p) => p.id === id);
            const at = SQUARES.indexOf((now ?? START[id]).square);
            return (
              <span
                key={id}
                className={`absolute top-0 left-0 h-1/8 w-1/8 p-[1%] transition-all duration-500 ease-out [&_svg]:h-full [&_svg]:w-full ${now ? "" : "opacity-0"}`}
                style={{ transform: `translate(${(at % 8) * 100}%, ${Math.floor(at / 8) * 100}%)` }}
                dangerouslySetInnerHTML={{ __html: PIECES[kind] }}
              />
            );
          })}
        </div>
        <p className="mt-4 text-[1.0625rem] font-medium">{head}</p>
        <p className="min-h-[3em] text-[0.9375rem] leading-normal text-muted">
          {line}
          {lookup ? <span className="text-clay xl:hidden"> That reply was stored, and checked by Stockfish.</span> : null}
        </p>
      </div>
      <div className={`window hidden w-56 p-4 text-[0.875rem] transition-all duration-700 xl:block ${lookup ? "opacity-100" : "translate-x-3 opacity-0"}`}>
        <p className="font-medium">Stored reply</p>
        <dl className="mt-3 space-y-2.5">
          {[
            ["Wrong move", WRONG],
            ["Best reply", REPLY],
            ["Reason", "capture"],
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between gap-3">
              <dt className="text-muted">{label}</dt>
              <dd className="font-mono text-[0.8125rem]">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 border-t border-rule pt-3 text-clay">Checked by Stockfish, one of 164,296</p>
      </div>
    </div>
  );
}

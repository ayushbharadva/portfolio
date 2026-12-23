/** PatchPilot's window at each stage of the story. The documents are the three in the project's seed folder. */
export function PatchPilotStory({ stage }: { stage: number }) {
  const recalled = stage >= 1;
  const released = stage >= 2;
  const answered = stage >= 3;
  const wire = "transition-all duration-700";
  return (
    <div className="window flex h-full min-h-[27rem] flex-col text-[0.875rem]">
      <div className="flex items-center justify-between border-b border-rule px-4 py-3 sm:px-5">
        <span className="font-medium">PatchPilot</span>
        <span className="text-muted">{answered ? "Answer ready" : released ? "Memory updated" : recalled ? "2 documents recalled" : "New bug"}</span>
      </div>

      <div className="relative min-h-[23rem] flex-1 max-[379px]:min-h-[31rem] sm:min-h-[17rem] overflow-hidden">
        <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" fill="none" strokeWidth="1.5">
          {[
            { d: "M50 16 C 50 34, 24 32, 24 46", show: recalled, tone: "stroke-signal" },
            { d: "M50 16 C 50 34, 76 32, 76 46", show: recalled, tone: released ? "stroke-bad" : "stroke-signal" },
            { d: "M50 16 C 50 50, 50 56, 50 80", show: released, tone: "stroke-signal" },
            { d: "M50 82 C 62 74, 76 72, 76 58", show: released, tone: "stroke-clay" },
          ].map((line) => (
            <path key={line.d} d={line.d} vectorEffect="non-scaling-stroke" className={`${wire} ${line.tone} ${line.show ? "opacity-70" : "opacity-0"}`} />
          ))}
        </svg>
        <Node at="top-3 left-1/2 translate-y-0! sm:top-[16%] sm:-translate-y-1/2!" show title="Forgot-password emails aren't sending" note="Bug report" strong />
        <Node at="top-[52%] left-[24%]" show waiting={!recalled} title="Mail worker gets stuck" note="Incident report, kept" />
        <Node at="top-[52%] left-[76%]" show waiting={!recalled} title={"Run flush_\u200bmail_\u200bqueue"} note={released ? "Stale since 1.9" : "Workaround for 1.8"} stale={released} />
        <Node at="bottom-3 left-1/2 translate-y-0! sm:top-[85%] sm:bottom-auto sm:-translate-y-1/2!" show={released} title="Emails go through SendGrid" note="Release notes for 1.9" />
      </div>

      <div className="border-t border-rule bg-inset px-4 py-4 sm:px-5">
        <p className="text-muted">Recommended fix</p>
        <p className="mt-1 min-h-[3em] max-w-[52ch] text-[1rem] leading-normal font-medium">
          {answered
            ? "Nothing to run by hand. Release 1.9 sends these emails through SendGrid."
            : released
              ? "The 1.8 workaround no longer applies. Checking the new release."
              : recalled
                ? "Run the flush_mail_queue script. It restarts the stuck mail worker."
                : "Looking through past incidents and releases."}
        </p>
        <p className={`mt-1 text-clay ${wire} ${answered ? "opacity-100" : "opacity-0"}`}>Evidence: incident report, release notes for 1.9</p>
      </div>
    </div>
  );
}

function Node({ at, show, title, note, stale = false, strong = false, waiting = false }: { at: string; show: boolean; title: string; note: string; stale?: boolean; strong?: boolean; waiting?: boolean }) {
  return (
    <div
      className={`absolute w-[46%] max-w-[15rem] -translate-x-1/2 -translate-y-1/2 rounded-lg border px-3 py-2 transition-all duration-700 ${at} ${!show ? "scale-95 opacity-0" : waiting ? "scale-95 opacity-45" : "scale-100 opacity-100"} ${strong ? "border-signal bg-surface" : stale ? "border-bad bg-surface" : "border-rule bg-inset"}`}
    >
      <p className={`leading-snug font-medium ${stale ? "text-muted line-through decoration-bad" : ""}`}>{title}</p>
      <p className={`mt-0.5 text-[0.8125rem] ${stale ? "text-bad" : "text-muted"}`}>{note}</p>
    </div>
  );
}

"use client";

import { useState } from "react";

type Name = "incidents" | "workarounds_v1_8" | "workarounds_v1_9";

const DOCS: Record<Name, { title: string; quote: string; fix?: string }> = {
  incidents: {
    title: "Incident report",
    quote: "The custom mail worker that processes the transactional email queue appears to be getting stuck.",
  },
  workarounds_v1_8: {
    title: "Workaround for 1.8",
    quote: "The DevOps team must manually run the flush_mail_queue script on the production server every 30 minutes.",
    fix: "Run the flush_mail_queue script. It restarts the stuck mail worker and sends the waiting emails.",
  },
  workarounds_v1_9: {
    title: "Release notes for 1.9",
    quote: "The custom mail worker has been completely removed. The flush_mail_queue script is now obsolete and has been deleted.",
    fix: "Nothing to run by hand. Password emails now go through the SendGrid API, and the old mail worker is gone.",
  },
};

const newest = (memory: Name[]) => memory.filter((n) => n !== "incidents").sort().at(-1)!;
// The project's own rule: any workaround that isn't the newest is stale. Incident records never are.
const isStale = (name: Name, memory: Name[]) => name !== "incidents" && name !== newest(memory);

const START: Name[] = ["incidents", "workarounds_v1_8"];

export function Drift() {
  const [memory, setMemory] = useState<Name[]>(START);
  const [asked, setAsked] = useState<Name[] | null>(null); // what memory held when the question was asked
  const [notice, setNotice] = useState("");

  const outdated = asked && asked.join() !== memory.join();
  const released = memory.includes("workarounds_v1_9");
  const forgotten = !memory.includes("workarounds_v1_8");
  const next = !asked ? "ask" : !released ? "release" : !forgotten ? "forget" : outdated ? "ask" : "done";

  function forget(name: Name) {
    if (!isStale(name, memory)) {
      setNotice(`The server refused to forget ${name}: "That dataset can't be forgotten."`);
      return;
    }
    setMemory(memory.filter((n) => n !== name));
    setNotice(`Forgot ${name}. Nothing else was touched.`);
  }

  const source = asked && newest(asked);

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8 @2xl:grid-cols-2 @2xl:gap-10">
      <div>
        <h3 className="font-semibold">What it remembers</h3>
        <ul className="mt-3 space-y-3">
          {memory.map((name) => {
            const stale = isStale(name, memory);
            return (
              <li key={name} className={`rounded-xl border bg-inset p-4 ${stale ? "border-bad" : "border-rule"}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <span className="font-semibold">{DOCS[name].title}</span>
                  <span className={`text-[0.875rem] ${stale ? "font-semibold text-bad" : "text-muted"}`}>{stale ? "stale, 1.9 replaced it" : name === "incidents" ? "kept for good" : "current"}</span>
                </div>
                <p className={`mt-1 text-[0.9375rem] text-muted ${stale ? "line-through decoration-bad" : ""}`}>{DOCS[name].quote}</p>
                <button type="button" onClick={() => forget(name)} className={`mt-2 min-h-8 text-[0.9375rem] ${next === "forget" && stale ? "btn btn-solid" : "link"}`}>
                  Forget this<span className="sr-only">: {DOCS[name].title}</span>
                </button>
              </li>
            );
          })}
        </ul>
        {released ? null : (
          <button
            type="button"
            className={`btn mt-4 ${next === "release" ? "btn-solid" : "btn-line"}`}
            onClick={() => {
              setMemory([...memory, "workarounds_v1_9"]);
              setNotice("Release 1.9 is in. PatchPilot marked the 1.8 workaround as stale by itself.");
            }}
          >
            Add the 1.9 release notes
          </button>
        )}
        <p role="status" className="mt-4 min-h-[3.4em] max-w-[52ch] text-[0.9375rem]">
          {notice}
        </p>
      </div>

      <div>
        <h3 className="font-semibold">What it answers</h3>
        <div className="mt-3 rounded-xl border border-rule bg-inset p-4 sm:p-5">
          <p>&ldquo;Forgot password emails not sending. What is the fix?&rdquo;</p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <button type="button" className={`btn ${next === "ask" ? "btn-solid" : "btn-line"}`} onClick={() => setAsked(memory)}>
              {asked ? "Ask again" : "Ask"}
            </button>
            {next === "done" ? (
              <button
                type="button"
                className="btn btn-line"
                onClick={() => {
                  setMemory(START);
                  setAsked(null);
                  setNotice("");
                }}
              >
                Start over
              </button>
            ) : null}
          </div>
          <div aria-live="polite" className="@2xl:min-h-[17rem]">
            {asked && source ? (
              <div className={`mt-5 border-t border-rule pt-4 transition-opacity ${outdated ? "opacity-55" : ""}`}>
                <p className="text-[1.125rem] font-semibold">{DOCS[source].fix}</p>
                <p className="mt-4 text-[0.875rem] text-muted">Evidence</p>
                <ul className="mt-1 space-y-2 text-[0.9375rem]">
                  {asked.map((name) => (
                    <li key={name}>
                      <span className="font-mono text-[0.8125rem]">{name}</span>
                      {isStale(name, asked) ? <span className="text-bad"> stale, so it can&apos;t be the answer</span> : null}
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <p className="mt-5 max-w-[40ch] border-t border-rule pt-4 text-[0.9375rem] text-muted">
                Ask first. Then add the 1.9 release notes and ask again to see the answer change.
              </p>
            )}
            {outdated ? <p className="mt-4 font-semibold">Its memory changed after this answer. Ask again.</p> : null}
          </div>
        </div>
      </div>
    </div>
  );
}

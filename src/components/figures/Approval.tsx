"use client";

import { useState } from "react";
import { DRAFT, FACTS, findProblems, MISTAKES } from "./email";

/** Play the model: write a draft, see what the checks say, and approve one exact text. */
export function Approval() {
  const [text, setText] = useState(DRAFT);
  const [approved, setApproved] = useState<string | null>(null);
  const [sentText, setSentText] = useState<string | null>(null);

  const problems = findProblems(text);
  const counts = approved === text;
  const sent = sentText === text;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8 @2xl:grid-cols-2 @2xl:gap-10">
      <div>
        <h3 className="font-medium">
          <label htmlFor="draft">The model&apos;s draft</label>
        </h3>
        <textarea
          id="draft"
          value={text}
          onChange={(event) => setText(event.target.value)}
          maxLength={700}
          spellCheck={false}
          className="mt-3 block min-h-[17rem] w-full resize-y rounded-xl border border-rule bg-inset p-4 text-[1rem] leading-relaxed text-fg @2xl:min-h-[14rem]"
        />
        <p className="mt-4 text-[0.9375rem] text-muted">Change it yourself, or make a mistake for the model:</p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {[...MISTAKES, { name: "Back to the real draft", text: DRAFT }].map((option) => (
            <li key={option.name}>
              <button type="button" onClick={() => setText(option.text)} className="min-h-9 rounded-lg border border-rule px-3 text-[0.9375rem] transition-colors hover:border-signal hover:text-signal">
                {option.name}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="font-medium">What Python found in the papers</h3>
        <ul className="mt-3 space-y-1.5 text-[0.9375rem] text-muted">
          {FACTS.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
        <div className={`mt-6 rounded-xl border bg-inset p-4 sm:p-5 ${problems.length ? "border-bad" : "border-rule"}`}>
          <div aria-live="polite" className="@2xl:min-h-[9.5rem]">
            {problems.length ? (
              <>
                <p className="font-medium text-bad">Refused. You never see this draft.</p>
                <p className="mt-2 text-[0.9375rem]">The model tries again, and is told:</p>
                <ul className="mt-1 list-disc space-y-1 pl-5 text-[0.9375rem]">
                  {problems.map((problem) => (
                    <li key={problem}>{problem}</li>
                  ))}
                </ul>
              </>
            ) : (
              <>
                <p className="font-medium">{sent ? "Sent, once." : counts ? "Approved by you." : "The checks pass. Now it's your turn."}</p>
                <p className="mt-2 text-[0.9375rem] text-muted">
                  {sent
                    ? "Exactly the text you approved. Nothing really left this page."
                    : counts
                      ? "The approval counts for this exact text. Change a word and see."
                      : approved
                        ? "This isn't the text you approved, so that approval doesn't count here."
                        : "Nothing is sent without an approval."}
                </p>
              </>
            )}
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" className={`btn ${counts ? "btn-line" : "btn-solid"} disabled:opacity-45`} disabled={problems.length > 0 || counts || sent} onClick={() => setApproved(text)}>
              Approve
            </button>
            <button type="button" className={`btn ${counts ? "btn-solid" : "btn-line"} disabled:opacity-45`} disabled={problems.length > 0 || !counts || sent} onClick={() => setSentText(text)}>
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

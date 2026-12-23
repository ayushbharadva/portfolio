"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { profile, type Step } from "@/data/content";
import { check, read, written, type Call } from "@/lib/commands";
import { lightsOn, setLights } from "@/lib/lights";

const IDLE: Step[] = [
  { by: "Model", text: "Turns your words into a tool call" },
  { by: "Check", text: "Code decides if that call may run" },
  { by: "App", text: "Runs it on this page" },
  { by: "Reply", text: "Tells you what happened" },
];

const done = (call: Call): [doing: string, reply: string] => {
  switch (call.tool) {
    case "set_lights":
      return ["Switches the colours of the whole site", `\u201cThe lights are ${call.args.on ? "on" : "off"}.\u201d`];
    case "open_project":
      return ["Scrolls to the project", `\u201cHere is ${call.args.name === "patchpilot" ? "PatchPilot" : "ChessPal"}.\u201d`];
    case "show_section":
      return ["Scrolls to that section", "\u201cHere you go.\u201d"];
    case "copy_email":
      return ["Copies the address to your clipboard", `\u201cCopied ${profile.email}.\u201d`];
    case "open_resume":
      return ["Opens the PDF", "\u201cOpening the resume.\u201d"];
  }
};

/** A small assistant for the page itself. "Turn off the lights" really does. Its steps follow Qe'ra, the assistant I work on. */
export function Command() {
  const router = useRouter();
  const [text, setText] = useState("");
  const [run, setRun] = useState<{ id: number; request: string; steps: Step[] } | null>(null);
  const [dark, setDark] = useState(false);
  const field = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // The first suggestion offers whichever way the lights aren't, also after the switch in the menu.
  useEffect(() => {
    const sync = () => setDark(!lightsOn());
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => {
      observer.disconnect();
      clearTimeout(timer.current);
    };
  }, []);

  function act(call: Call) {
    switch (call.tool) {
      case "set_lights": {
        const box = field.current?.getBoundingClientRect();
        return setLights(call.args.on, box && { x: box.left + 40, y: box.top + box.height / 2 });
      }
      case "open_project":
        return router.push(`/#${call.args.name}`);
      case "show_section":
        return router.push(`/#${call.args.id}`);
      case "copy_email":
        return void navigator.clipboard?.writeText(profile.email).catch(() => {
          window.location.href = `mailto:${profile.email}`;
        });
      case "open_resume":
        return window.location.assign(profile.resume);
    }
  }

  function send(request: string) {
    if (!request.trim()) return field.current?.focus();
    clearTimeout(timer.current);
    setText("");
    const reading = read(request);
    const next = (steps: Step[]) => setRun({ id: (run?.id ?? 0) + 1, request, steps });
    if ("ask" in reading) {
      return next([
        { by: "Model", text: "Finds no clear tool for this" },
        { by: "Reply", text: `\u201c${reading.ask}\u201d` },
      ]);
    }
    const { call } = reading;
    const verdict = check(call, { lightsOn: lightsOn() });
    const [doing, reply] = done(call);
    const first: Step[] = [
      { by: "Model", text: "Picks a tool", code: written(call) },
      { by: "Check", text: verdict.text },
    ];
    if (!verdict.ok) return next([...first, { by: "Reply", text: "\u201cNothing to do.\u201d" }]);
    next([...first, { by: "App", text: doing }, { by: "Reply", text: reply }]);
    timer.current = setTimeout(() => act(call), matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1250);
  }

  const suggestions = [dark ? "Turn on the lights" : "Turn off the lights", "Show me PatchPilot", "Copy the email address", "Lock the front door"];
  const steps = run?.steps ?? IDLE;
  const reply = run?.steps.at(-1);

  return (
    <div className="haze no-print mt-12 p-2.5 sm:p-8 lg:mt-16 lg:p-12">
      <div className="window mx-auto max-w-[66rem]">
        <div className="flex flex-wrap justify-between gap-x-4 border-b border-rule px-4 py-3 text-[0.9375rem] sm:px-6">
          <h2 className="font-medium">An assistant for this page</h2>
          <p className="text-muted">Runs on a few rules, not a live model</p>
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)] md:grid-cols-2">
          <div className="flex flex-col p-4 sm:p-6 md:min-h-[24rem]">
            <div aria-live="polite" className="flex-1 space-y-3" key={run?.id ?? 0}>
              {run && reply ? (
                <>
                  <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-inset px-4 py-2.5">
                    <span className="sr-only">You: </span>
                    {run.request}
                  </p>
                  <p className="step w-fit max-w-[90%] py-1.5" style={{ "--i": run.steps.length - 1 } as React.CSSProperties}>
                    {reply.text.replace(/[\u201c\u201d]/g, "")}
                  </p>
                </>
              ) : (
                <p className="max-w-[90%] py-1.5">Tell me what to do on this page, or pick one of these. The steps show how each request is handled.</p>
              )}
            </div>
            <ul className="mt-6 flex flex-wrap gap-2">
              {suggestions.map((s) => (
                <li key={s}>
                  <button type="button" onClick={() => send(s)} className="min-h-9 rounded-lg border border-rule px-3 text-[0.9375rem] transition-colors hover:border-signal hover:text-signal">
                    {s}
                  </button>
                </li>
              ))}
            </ul>
            <form
              className="mt-3 flex items-center gap-2 rounded-xl border border-rule bg-bg p-1.5 pl-4 transition-colors has-[input:focus-visible]:border-signal has-[input:focus-visible]:ring-1 has-[input:focus-visible]:ring-signal"
              onSubmit={(event) => {
                event.preventDefault();
                send(text);
              }}
            >
              <label htmlFor="command" className="sr-only">
                Give this page a command
              </label>
              <input
                ref={field}
                id="command"
                value={text}
                onChange={(event) => setText(event.target.value)}
                placeholder="Type a request"
                autoComplete="off"
                maxLength={90}
                className="min-w-0 flex-1 bg-transparent text-fg outline-none placeholder:text-muted"
              />
              <button type="submit" className="btn btn-solid min-h-10!">
                Send
              </button>
            </form>
          </div>

          <div className="border-t border-rule bg-inset/60 p-4 sm:p-6 md:border-t-0 md:border-l">
            <h3 className="text-[0.9375rem] text-muted">What happens to a request</h3>
            <ol key={run?.id ?? 0} className="mt-5">
              {steps.map((step, i) => (
                <li key={step.by} className="step relative pb-6 pl-7 last:pb-0" style={{ "--i": i } as React.CSSProperties}>
                  {i < steps.length - 1 ? <span aria-hidden className="absolute top-4 bottom-[-0.35rem] left-[4.5px] w-px bg-rule" /> : null}
                  <span aria-hidden className={`absolute top-[0.45rem] left-0 h-2.5 w-2.5 rounded-full ${step.by === "Check" ? "bg-clay" : "bg-signal"}`} />
                  <p className={`font-medium ${step.by === "Check" ? "text-clay" : ""}`}>{step.by}</p>
                  <p className="text-muted">{step.text}</p>
                  {step.code ? <code className="mt-2 inline-block max-w-full rounded-md border border-rule bg-surface px-2.5 py-1.5 font-mono text-[0.8125rem] leading-5 break-words">{step.code}</code> : null}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}

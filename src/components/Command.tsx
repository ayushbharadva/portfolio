"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { profile, type Step } from "@/data/content";
import { check, read, written, type Call } from "@/lib/commands";
import { lightsOn, setLights } from "@/lib/lights";
import { Flow } from "./Flow";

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

/** A command line for the page itself. "Turn off the lights" really does. */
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

  return (
    <div className="zone zone-ink no-print rounded-[1.75rem] p-5 sm:p-8">
      <form
        className="flex items-center gap-3 border-b-2 border-rule pb-4 focus-within:border-signal"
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
          placeholder="Try a command"
          autoComplete="off"
          maxLength={90}
          className="display min-w-0 flex-1 bg-transparent py-1 text-[clamp(1.125rem,2.5vw,2.125rem)] text-fg outline-none placeholder:text-muted"
        />
        <button type="submit" className="btn btn-solid">
          Run
        </button>
      </form>
      <ul className="mt-4 flex flex-wrap gap-2">
        {suggestions.map((s) => (
          <li key={s}>
            <button type="button" onClick={() => send(s)} className="min-h-10 rounded-full bg-inset px-4 text-[0.9375rem] font-medium transition-colors hover:bg-signal hover:text-on-signal">
              {s}
            </button>
          </li>
        ))}
      </ul>
      <div aria-live="polite" className="mt-7 xl:min-h-[11.5rem]">
        {run ? <p className="sr-only">You asked: {run.request}</p> : null}
        <Flow key={run?.id ?? 0} steps={run?.steps ?? IDLE} />
      </div>
      <p className="mt-6 text-[0.9375rem] text-muted">Runs on a few rules in the page, not a live model. The steps follow Qe&apos;ra, the assistant I work on, simplified.</p>
    </div>
  );
}

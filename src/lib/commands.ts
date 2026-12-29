// The opening's command line. It is a small set of rules, not a language model, but a request takes
// the same route as in a tool-calling assistant: words, a tool call, a check in code, then the action.

export type Call =
  | { tool: "set_lights"; args: { on: boolean } }
  | { tool: "open_project"; args: { name: "pwork" | "patchpilot" | "chesspal" } }
  | { tool: "show_section"; args: { id: "experience" | "work" | "skills" | "contact" } }
  | { tool: "copy_email"; args: Record<string, never> }
  | { tool: "open_resume"; args: Record<string, never> };

export type Reading = { call: Call } | { ask: string };

const CANNOT = "I can't do that here. I can switch the lights, open a project, show a section, copy the email address or open the resume.";

/** Turns a request into a tool call, or into a question when it isn't clear which one is meant. */
export function read(request: string): Reading {
  const text = request.toLowerCase().replace(/[\u2018\u2019]/g, "'");
  const has = (pattern: RegExp) => pattern.test(text);

  if (has(/\b(don't|dont|do not|never)\b/)) return { ask: "Then I'll leave everything as it is. What should I do instead?" };
  if (has(/\b(lights?|lamps?|dark|bright|theme)\b/)) {
    const off = has(/\b(off|out|dark|dim|down)\b/);
    const on = has(/\b(on|up|bright|light mode|light theme)\b/);
    if (off === on) return { ask: "Do you want the lights on or off?" };
    return { call: { tool: "set_lights", args: { on } } };
  }
  if (has(/\bp-?work\b|insurance|renewal/)) return { call: { tool: "open_project", args: { name: "pwork" } } };
  if (has(/patch ?pilot|incident/)) return { call: { tool: "open_project", args: { name: "patchpilot" } } };
  if (has(/chess/)) return { call: { tool: "open_project", args: { name: "chesspal" } } };
  if (has(/\b(resume|cv|résumé)\b/)) return { call: { tool: "open_resume", args: {} } };
  if (has(/\bcopy\b.*\b(e-?mail|address)\b/)) return { call: { tool: "copy_email", args: {} } };
  if (has(/\b(contact|e-?mail|hire|reach|talk)\b/)) return { call: { tool: "show_section", args: { id: "contact" } } };
  if (has(/\b(projects?|built|made)\b/)) return { call: { tool: "show_section", args: { id: "work" } } };
  if (has(/\b(skills?|stack|tools?|languages?)\b/)) return { call: { tool: "show_section", args: { id: "skills" } } };
  if (has(/\b(experience|work|job|career)\b/)) return { call: { tool: "show_section", args: { id: "experience" } } };
  return { ask: CANNOT };
}

/** The check between the tool call and the action: a repeat is stopped. */
export function check(call: Call, state: { lightsOn: boolean }): { ok: boolean; text: string } {
  if (call.tool === "set_lights" && call.args.on === state.lightsOn) return { ok: false, text: `The lights are already ${call.args.on ? "on" : "off"}, so nothing runs` };
  return { ok: true, text: "Allowed on this page, and not a repeat" };
}

export const written = ({ tool, args }: Call) =>
  `${tool}(${Object.entries(args)
    .map(([key, value]) => `${key}: ${JSON.stringify(value)}`)
    .join(", ")})`;

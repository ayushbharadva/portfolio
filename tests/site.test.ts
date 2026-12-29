import assert from "node:assert/strict";
import { test } from "node:test";
import { projects, skills, experience } from "../src/data/content";
import { check, read, written } from "../src/lib/commands";
import puzzle from "../src/data/chess-puzzle.json";
import app from "../src/data/chesspal-app.json";
import { readFen, SQUARES } from "../src/components/figures/chess";
import { DRAFT, findProblems, MISTAKES } from "../src/components/figures/email";

test("every stored chess reply is readable and the answer is never listed as wrong", () => {
  puzzle.refutations.forEach((line, i) => {
    const tokens = line.split(" ");
    for (const token of tokens) assert.match(token, /^([a-h][1-8]){4}[cd]$/);
    const wrong = tokens.map((t) => t.slice(0, 4));
    assert.equal(new Set(wrong).size, wrong.length);
    assert.ok(!wrong.includes(puzzle.moves[i * 2]));
  });
});

test("every link inside the site points at something that exists", () => {
  const targets = new Set([...projects.map((p) => `/work/${p.slug}`), ...experience.areas.map((a) => `/#${a.id}`)]);
  for (const { href } of skills.flatMap((s) => s.usedIn)) assert.ok(targets.has(href), href);
});

test("every project has a walkthrough, and every AI system at work has a step that checks the model", () => {
  for (const { slug, story } of projects) assert.equal(story.length, 4, slug);
  for (const { id, parts } of experience.areas.filter((a) => a.parts)) assert.ok(parts!.some((part) => part.check), id);
});

test("pwork's real draft passes its checks, and every offered mistake is refused for its own reason", () => {
  assert.deepEqual(findProblems(DRAFT), []);
  assert.deepEqual(
    MISTAKES.map(({ text }) => findProblems(text)),
    [
      ["it says 'from ₹9200', but that is the wrong way around"],
      ["these numbers are not in the facts: 1500"],
      ["it talks about a claim, which is not in the facts"],
      ["the body must mention discount"],
    ],
  );
  assert.deepEqual(findProblems(`${DRAFT} That is high compared to ₹7,800.`), []);
});

test("the chess walkthrough uses a wrong move and reply from the stored data", () => {
  assert.ok(puzzle.refutations[0].split(" ").includes("g1e1e4e1c"));
  assert.equal(puzzle.moves[0], "e8f6");
});

test("every ChessPal lesson step can be solved, and every puzzle reply can be played", () => {
  const lessons: { steps: { kind: string; options?: string[]; answer?: number; answers?: string[]; line?: string[]; legal?: string[] }[] }[] = app.lessons;
  for (const step of lessons.flatMap((l) => l.steps)) {
    if (step.kind === "choice") assert.ok(step.options![step.answer!]);
    if (step.kind === "tap") for (const square of step.answers!) assert.ok(SQUARES.includes(square));
    if (step.kind === "move") assert.ok(step.line!.length === 1 && step.legal!.includes(step.line![0]));
    assert.ok(["read", "choice", "tap", "move"].includes(step.kind), step.kind);
  }
  const pieces = readFen(app.puzzle.fen);
  const wrong: Record<string, { reply: string; text: string }> = app.puzzle.wrong;
  assert.ok(!(app.puzzle.answer in wrong));
  for (const [move, { reply, text }] of Object.entries(wrong)) {
    assert.ok(text);
    assert.equal(pieces.find((p) => p.square === move.slice(0, 2))?.kind[0], "b", move);
    assert.equal(pieces.find((p) => p.square === reply.slice(0, 2))?.kind[0], "w", reply);
  }
});

test("the command line picks the right tool, and asks when it can't tell", () => {
  const picks: [string, string][] = [
    ["Turn off the lights", "set_lights(on: false)"],
    ["turn the lights back on please", "set_lights(on: true)"],
    ["Show me pwork", 'open_project(name: "pwork")'],
    ["Show me PatchPilot", 'open_project(name: "patchpilot")'],
    ["Copy the email address", "copy_email()"],
    ["How do I contact you?", 'show_section(id: "contact")'],
    ["where is your resume", "open_resume()"],
  ];
  for (const [request, call] of picks) {
    const reading = read(request);
    assert.ok("call" in reading, request);
    assert.equal(written(reading.call), call);
  }
  for (const request of ["Lock the front door", "Don't turn off the lights", "lights", "turn the lights on and off"]) assert.ok("ask" in read(request), request);
});

test("a repeated light command is stopped before it runs", () => {
  const off = { tool: "set_lights", args: { on: false } } as const;
  assert.ok(check(off, { lightsOn: true }).ok);
  assert.ok(!check(off, { lightsOn: false }).ok);
});

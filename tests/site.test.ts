import assert from "node:assert/strict";
import { test } from "node:test";
import { projects, skills, traces, experience } from "../src/data/content";
import { plates } from "../src/components/figures/plates";
import puzzle from "../src/data/chess-puzzle.json";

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
  for (const { href } of [...traces, ...skills.flatMap((s) => s.usedIn)]) assert.ok(targets.has(href), href);
});

test("every project has a colour plate, and every trace has a step that checks the model", () => {
  for (const { slug } of projects) assert.ok(plates[slug], slug);
  for (const { name, steps } of traces) assert.ok(steps.some((step) => step.by === "Check"), name);
});

"use client";

import Link from "next/link";
import { useState } from "react";
import { skills } from "@/data/content";

const systems = [...new Map(skills.flatMap((s) => s.usedIn).map((use) => [use.label, use])).values()];

/** The skills in large type. Picking a system marks the groups it draws on. */
export function Skills() {
  const [picked, setPicked] = useState(systems[0].label);
  const system = systems.find((s) => s.label === picked)!;
  return (
    <section id="skills" aria-labelledby="skills-title" className="zone zone-paper panel">
      <div className="wrap pt-20 pb-32 lg:pt-28 lg:pb-40">
        <h2 id="skills-title" className="giant text-[17vw] sm:text-[min(12vw,13rem)]">
          Skills
        </h2>
        <div className="no-print mt-10 flex flex-wrap items-center gap-2" role="group" aria-label="Show where each skill was used">
          <span className="mr-2 text-[1.125rem] font-medium">Show what I used in</span>
          {systems.map(({ label }) => (
            <button
              key={label}
              type="button"
              aria-pressed={label === picked}
              onClick={() => setPicked(label)}
              className="min-h-11 rounded-full border-2 border-rule px-4 font-semibold transition-colors hover:border-fg aria-pressed:border-fg aria-pressed:bg-fg aria-pressed:text-bg"
            >
              {label}
            </button>
          ))}
        </div>
        <dl className="mt-10">
          {skills.map((skill) => {
            const used = skill.usedIn.some((use) => use.label === picked);
            return (
              <div
                key={skill.group}
                className={`-mx-4 grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-1 rounded-2xl px-4 py-5 transition-colors duration-300 sm:-mx-6 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,3.2fr)] lg:items-baseline ${used ? "bg-[#ffc022] text-[#1d0a1f]" : ""}`}
              >
                <dt className="text-[1.125rem] font-semibold">
                  {skill.group}
                  {used ? <span className="sr-only">, used in {picked}</span> : null}
                </dt>
                <dd className="display text-[clamp(1.375rem,2.7vw,2.5rem)] leading-[1.2]!">{skill.items.join(", ")}</dd>
              </div>
            );
          })}
        </dl>
        <p className="mt-8 text-[1.125rem]">
          <Link href={system.href} className="link font-semibold">
            Read about {system.label}
          </Link>
        </p>
      </div>
    </section>
  );
}

"use client";

import { marquee, profile } from "@/data/content";
import { Reveal, SectionLabel } from "./Motion";

export function Marquee() {
  const row = [...marquee, ...marquee];
  return (
    <div className="overflow-hidden py-8">
      <div className="relative -mx-4 -rotate-2 border-y border-line bg-volt py-4 text-ink">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-display text-2xl font-bold uppercase tracking-tight sm:text-3xl">
          {row.map((t, i) => (
            <span key={i} className="flex items-center gap-10">
              {t}
              <span aria-hidden className="text-ink/40">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="relative px-4 py-28 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionLabel index="01">About</SectionLabel>
        <Reveal>
          <p className="max-w-4xl font-display text-2xl font-medium leading-snug tracking-tight sm:text-3xl">
            {profile.about}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

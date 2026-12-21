"use client";

import { profile } from "@/data/content";
import { Reveal, SectionLabel } from "./Motion";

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

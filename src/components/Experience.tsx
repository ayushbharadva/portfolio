"use client";

import { motion, useScroll } from "motion/react";
import { useRef } from "react";
import { education, experience } from "@/data/content";
import { Reveal, SectionLabel } from "./Motion";

export function Experience() {
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 70%", "end 60%"],
  });

  return (
    <section id="work" className="relative px-4 py-28 sm:px-8 sm:py-36">
      <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-[1fr_1.6fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionLabel index="02">Experience</SectionLabel>
          <Reveal>
            <h2 className="font-display text-5xl font-bold tracking-tight sm:text-6xl">
              {experience.company}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-xl text-snow">{experience.title}</p>
            <p className="mt-1 font-mono text-sm text-fog">
              {experience.period} · {experience.location}
            </p>
            <p className="mt-6 max-w-sm text-fog">
              Four React Native products for Android and iOS: an LLM-powered
              assistant, live video streaming, real-time control and 3D
              rendering.
            </p>
          </Reveal>
          <Reveal
            delay={0.2}
            className="mt-10 rounded-2xl border border-line bg-white/[0.02] p-5"
          >
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-fog">
              Education
            </p>
            <p className="mt-2 font-semibold">{education.degree}</p>
            <p className="text-sm text-fog">
              {education.school} · {education.period}
            </p>
          </Reveal>
        </div>

        <div ref={listRef} className="relative pl-8 sm:pl-12">
          {/* timeline rail that fills as you scroll */}
          <div className="absolute left-0 top-2 bottom-2 w-px bg-line" />
          <motion.div
            style={{ scaleY: scrollYProgress }}
            className="absolute left-0 top-2 bottom-2 w-px origin-top bg-gradient-to-b from-volt to-violet"
          />

          <div className="space-y-8">
            {experience.products.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.05} className="relative">
                <span className="absolute -left-8 top-8 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-volt bg-ink sm:-left-12" />
                <article className="group rounded-3xl border border-line bg-ink-2/60 p-6 transition duration-500 hover:-translate-y-1 hover:border-volt/40 hover:bg-ink-2 sm:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                      {p.name}
                    </h3>
                    {p.inStores && (
                      <span className="rounded-full border border-volt/30 bg-volt/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-volt">
                        App Store · Google Play
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-fog">{p.tagline}</p>
                  <ul className="mt-5 space-y-3">
                    {p.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex gap-3 leading-relaxed text-snow/85"
                      >
                        <span className="mt-2.5 h-1 w-3 shrink-0 rounded-full bg-volt/70" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-white/5 px-3 py-1 font-mono text-xs text-fog"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

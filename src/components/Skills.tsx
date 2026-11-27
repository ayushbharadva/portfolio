"use client";

import { motion } from "motion/react";
import { skills } from "@/data/content";
import { Reveal, SectionLabel } from "./Motion";

export function Skills() {
  return (
    <section id="skills" className="relative px-4 py-28 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionLabel index="04">Toolbox</SectionLabel>
        <Reveal>
          <h2 className="font-display text-5xl font-bold tracking-tight sm:text-7xl">
            What I work with
          </h2>
        </Reveal>

        <div className="mt-16 divide-y divide-line border-y border-line">
          {skills.map((g, gi) => (
            <Reveal
              key={g.group}
              delay={gi * 0.05}
              className="grid gap-5 py-8 md:grid-cols-[14rem_1fr]"
            >
              <h3 className="font-mono text-sm uppercase tracking-[0.25em] text-volt">
                {g.group}
              </h3>
              <motion.ul
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-60px" }}
                variants={{ show: { transition: { staggerChildren: 0.035 } } }}
                className="flex flex-wrap gap-2.5"
              >
                {g.items.map((s) => (
                  <motion.li
                    key={s}
                    variants={{
                      hidden: { opacity: 0, scale: 0.8 },
                      show: { opacity: 1, scale: 1 },
                    }}
                    whileHover={{ y: -3 }}
                    className="cursor-default rounded-full border border-line bg-white/[0.03] px-4 py-2 text-sm transition-colors hover:border-volt hover:bg-volt hover:text-ink"
                  >
                    {s}
                  </motion.li>
                ))}
              </motion.ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

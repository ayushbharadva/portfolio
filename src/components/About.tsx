"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useTransform,
} from "motion/react";
import { useEffect, useRef } from "react";
import { marquee, profile, stats } from "@/data/content";
import { Reveal, SectionLabel } from "./Motion";

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const v = useMotionValue(0);
  const text = useTransform(
    v,
    (n) => Math.round(n).toLocaleString("en-US") + suffix,
  );

  useEffect(() => {
    if (inView) {
      const c = animate(v, to, { duration: 2, ease: [0.16, 1, 0.3, 1] });
      return () => c.stop();
    }
  }, [inView, to, v]);

  return <motion.span ref={ref}>{text}</motion.span>;
}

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
          <p className="max-w-4xl font-display text-3xl font-medium leading-tight tracking-tight sm:text-5xl">
            I build{" "}
            <span className="text-volt">AI-powered, production-grade</span>{" "}
            software end to end: the AI layer, the backend and the app people
            use.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-fog">
            {profile.summary}
          </p>
        </Reveal>

        <div className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 0.08}
              className="bg-ink p-6 sm:p-8"
            >
              <div className="font-display text-5xl font-bold tracking-tight sm:text-6xl">
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-3 text-sm text-fog">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

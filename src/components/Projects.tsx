"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { projects, type Project } from "@/data/content";
import { Reveal, SectionLabel } from "./Motion";

function TiltCard({ p, index }: { p: Project; index: number }) {
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const rx = useSpring(useTransform(y, [0, 1], [7, -7]), {
    stiffness: 150,
    damping: 15,
  });
  const ry = useSpring(useTransform(x, [0, 1], [-7, 7]), {
    stiffness: 150,
    damping: 15,
  });
  const gx = useTransform(x, (v) => v * 100);
  const gy = useTransform(y, (v) => v * 100);
  const glare = useMotionTemplate`radial-gradient(420px circle at ${gx}% ${gy}%, rgba(255,255,255,0.10), transparent 55%)`;

  return (
    <motion.article
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left) / r.width);
        y.set((e.clientY - r.top) / r.height);
      }}
      onPointerLeave={() => {
        x.set(0.5);
        y.set(0.5);
      }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-ink-2 p-7 sm:p-9"
    >
      <div
        className={`pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-gradient-to-br ${p.accent} opacity-20 blur-3xl transition duration-700 group-hover:scale-150 group-hover:opacity-40`}
      />
      <motion.div
        style={{ background: glare }}
        className="pointer-events-none absolute inset-0"
      />

      <div className="relative flex items-start justify-between gap-4">
        <span className="font-mono text-sm text-fog">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span
          className={`rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-wider ${
            p.status === "Live"
              ? "bg-volt text-ink"
              : "border border-line text-fog"
          }`}
        >
          {p.status}
        </span>
      </div>

      <h3
        className={`relative mt-10 bg-gradient-to-r ${p.accent} bg-clip-text font-display text-3xl font-bold tracking-tight text-transparent sm:text-4xl`}
      >
        {p.name}
      </h3>
      <p className="relative mt-4 flex-1 leading-relaxed text-snow/80">
        {p.blurb}
      </p>

      <div className="relative mt-6 flex flex-wrap gap-2">
        {p.stack.map((s) => (
          <span
            key={s}
            className="rounded-full bg-white/5 px-3 py-1 font-mono text-xs text-fog"
          >
            {s}
          </span>
        ))}
      </div>

      <div className="relative mt-8 flex gap-5 text-sm font-semibold">
        <a
          href={p.repo}
          target="_blank"
          rel="noreferrer"
          className="group/l inline-flex items-center gap-1.5 hover:text-volt"
        >
          Code{" "}
          <span className="transition group-hover/l:-translate-y-0.5 group-hover/l:translate-x-0.5">
            ↗
          </span>
        </a>
        {p.live && (
          <a
            href={p.live}
            target="_blank"
            rel="noreferrer"
            className="group/l inline-flex items-center gap-1.5 hover:text-volt"
          >
            Live demo{" "}
            <span className="transition group-hover/l:-translate-y-0.5 group-hover/l:translate-x-0.5">
              ↗
            </span>
          </a>
        )}
      </div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative px-4 py-28 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionLabel index="03">Side projects</SectionLabel>
        <Reveal>
          <h2 className="max-w-3xl font-display text-5xl font-bold tracking-tight sm:text-7xl">
            Things I build <span className="text-outline">after hours</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal
              key={p.name}
              delay={(i % 2) * 0.1}
              className={i === 0 ? "md:col-span-2" : ""}
            >
              <TiltCard p={p} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

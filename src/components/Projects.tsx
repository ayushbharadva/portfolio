"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { featuredProject, projects, type Project } from "@/data/content";
import { Reveal, SectionLabel } from "./Motion";

function ProjectLinks({ p }: { p: Project }) {
  const links = [
    { href: p.repo, label: "Code" },
    ...(p.live ? [{ href: p.live, label: "Live demo" }] : []),
  ];
  return (
    <div className="relative mt-8 flex gap-5 text-sm font-semibold">
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noreferrer"
          className="group/l inline-flex items-center gap-1.5 hover:text-volt"
        >
          {link.label}{" "}
          <span className="transition group-hover/l:-translate-y-0.5 group-hover/l:translate-x-0.5">
            ↗
          </span>
        </a>
      ))}
    </div>
  );
}

function CaseStudyList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="font-mono text-xs uppercase tracking-[0.25em] text-volt">
        {title}
      </h4>
      <ul className="mt-3 space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-3 leading-relaxed text-snow/85">
            <span className="mt-2.5 h-1 w-3 shrink-0 rounded-full bg-volt/70" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function FeaturedProject({ p }: { p: Project }) {
  const study = p.caseStudy;
  if (!study) return null;
  return (
    <article className="rounded-3xl border border-line bg-ink-2 p-7 sm:p-10">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-fog">
            Featured project
          </p>
          <h3 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            {p.name}
          </h3>
          <p className="mt-2 text-fog">{p.kind}</p>
        </div>
        {p.status && (
          <span className="rounded-full bg-volt px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-ink">
            {p.status}
          </span>
        )}
      </div>

      <p className="mt-6 max-w-3xl text-lg leading-relaxed text-snow/90">
        {p.blurb}
      </p>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <div>
          <h4 className="font-mono text-xs uppercase tracking-[0.25em] text-volt">
            Problem
          </h4>
          <p className="mt-3 leading-relaxed text-snow/85">{study.problem}</p>
        </div>
        <div>
          <h4 className="font-mono text-xs uppercase tracking-[0.25em] text-volt">
            What it does
          </h4>
          <p className="mt-3 leading-relaxed text-snow/85">
            {study.whatItDoes}
          </p>
        </div>
      </div>

      <div className="mt-10">
        <h4 className="font-mono text-xs uppercase tracking-[0.25em] text-volt">
          Architecture
        </h4>
        <ol className="mt-4 flex flex-col gap-2 md:flex-row md:items-stretch">
          {study.architecture.map((step, i) => (
            <li key={step} className="flex items-center gap-2 md:flex-1">
              <span className="flex-1 rounded-2xl border border-line bg-white/[0.03] px-4 py-3 text-sm">
                {step}
              </span>
              {i < study.architecture.length - 1 && (
                <span aria-hidden className="text-fog">
                  <span className="md:hidden">↓</span>
                  <span className="hidden md:inline">→</span>
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <CaseStudyList title="Key decisions" items={study.decisions} />
        <CaseStudyList title="Challenges" items={study.challenges} />
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <div>
          <h4 className="font-mono text-xs uppercase tracking-[0.25em] text-volt">
            Testing
          </h4>
          <p className="mt-3 leading-relaxed text-snow/85">{study.testing}</p>
        </div>
        <div>
          <h4 className="font-mono text-xs uppercase tracking-[0.25em] text-volt">
            Honest limits
          </h4>
          <p className="mt-3 leading-relaxed text-snow/85">{study.limits}</p>
        </div>
      </div>

      <div className="mt-10 flex flex-wrap gap-2">
        {p.stack.map((s) => (
          <span
            key={s}
            className="rounded-full bg-white/5 px-3 py-1 font-mono text-xs text-fog"
          >
            {s}
          </span>
        ))}
      </div>
      <ProjectLinks p={p} />
    </article>
  );
}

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
        {p.status && (
          <span
            className={`rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-wider ${
              p.status === "Live"
                ? "bg-volt text-ink"
                : "border border-line text-fog"
            }`}
          >
            {p.status}
          </span>
        )}
      </div>

      <h3
        className={`relative mt-10 bg-gradient-to-r ${p.accent} bg-clip-text font-display text-3xl font-bold tracking-tight text-transparent sm:text-4xl`}
      >
        {p.name}
      </h3>
      <p className="relative mt-1 text-sm text-fog">{p.kind}</p>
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

      <ProjectLinks p={p} />
    </motion.article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative px-4 py-28 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionLabel index="03">Projects</SectionLabel>
        <Reveal>
          <h2 className="max-w-3xl font-display text-5xl font-bold tracking-tight sm:text-7xl">
            Selected projects
          </h2>
        </Reveal>

        <Reveal className="mt-16">
          <FeaturedProject p={featuredProject} />
        </Reveal>

        <h3 className="mt-20 font-display text-2xl font-bold tracking-tight sm:text-3xl">
          Other work
        </h3>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={(i % 3) * 0.1} className="h-full">
              <TiltCard p={p} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

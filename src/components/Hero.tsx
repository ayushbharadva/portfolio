"use client";

import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/content";

const ease = [0.16, 1, 0.3, 1] as const;

function SplitWord({ word, delay }: { word: string; delay: number }) {
  return (
    // Padding (cancelled by negative margin) keeps descenders and the last
    // letter's outline inside the reveal mask without changing layout.
    <span
      className="-mr-[0.08em] -mb-[0.16em] inline-flex overflow-hidden pr-[0.08em] pb-[0.16em]"
      aria-hidden
    >
      {word.split("").map((ch, i) => (
        <motion.span
          key={i}
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          transition={{ duration: 1, delay: delay + i * 0.04, ease }}
          className="inline-block"
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(
      () => setI((n) => (n + 1) % profile.rotating.length),
      2200,
    );
    return () => clearInterval(t);
  }, []);
  return (
    // Own line with a fixed one-line height, so words of different lengths
    // never reflow the paragraph (which used to make the hero jump).
    <span className="relative grid h-[1.375em] overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={profile.rotating[i]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.6, ease }}
          className="col-start-1 row-start-1 whitespace-nowrap bg-gradient-to-r from-volt to-emerald-300 bg-clip-text text-transparent"
        >
          {profile.rotating[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Cursor-following spotlight
  const mx = useMotionValue(50);
  const my = useMotionValue(40);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${sx}% ${sy}%, rgba(198,255,61,0.13), transparent 60%)`;

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width) * 100);
        my.set(((e.clientY - r.top) / r.height) * 100);
      }}
      className="relative flex min-h-[100svh] items-center overflow-hidden px-4 pt-28 pb-16 sm:px-8"
    >
      {/* Backdrop */}
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-40 -left-40 h-[36rem] w-[36rem] animate-blob rounded-full bg-violet/30 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 top-1/3 h-[30rem] w-[30rem] animate-blob rounded-full bg-volt/20 blur-[120px] [animation-delay:-6s]" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-[24rem] w-[24rem] animate-blob rounded-full bg-cyan-500/20 blur-[120px] [animation-delay:-12s]" />
      <motion.div
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0"
      />

      <motion.div
        style={{ y, opacity }}
        className="relative mx-auto w-full max-w-6xl"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-4 py-1.5 font-mono text-xs text-fog"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-volt opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-volt" />
          </span>
          {profile.role} · {profile.platforms} · {profile.location}
        </motion.div>

        <h1 className="font-display text-[clamp(3.25rem,13vw,11rem)] font-bold leading-[0.88] tracking-[-0.04em]">
          <span className="sr-only">{profile.name}</span>
          <span className="block">
            <SplitWord word="Ayush" delay={0.25} />
          </span>
          <span className="mt-[0.12em] block text-outline">
            <SplitWord word="Bharadva" delay={0.45} />
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1, ease }}
          className="mt-10 max-w-3xl font-display text-2xl leading-snug text-balance text-fog sm:text-4xl"
        >
          I build React Native apps that are
          <RotatingWord />
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.2, ease }}
          className="mt-10 flex flex-wrap gap-3"
        >
          <a
            href="#work"
            className="group inline-flex items-center gap-2 rounded-full bg-volt px-6 py-3 font-semibold text-ink transition hover:shadow-[0_0_40px_-5px] hover:shadow-volt"
          >
            See my work
            <span className="transition group-hover:translate-x-1">→</span>
          </a>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-line px-6 py-3 font-semibold transition hover:border-snow/40 hover:bg-white/5"
          >
            GitHub
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-line px-6 py-3 font-semibold transition hover:border-snow/40 hover:bg-white/5"
          >
            LinkedIn
          </a>
          <a
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-line px-6 py-3 font-semibold transition hover:border-snow/40 hover:bg-white/5"
          >
            Resume
          </a>
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        aria-label="Scroll down"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 sm:block"
      >
        <span className="flex h-11 w-7 justify-center rounded-full border border-line pt-2">
          <motion.span
            animate={{ y: [0, 14, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="h-2 w-1 rounded-full bg-volt"
          />
        </span>
      </motion.a>
    </section>
  );
}

"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { useState } from "react";
import { profile } from "@/data/content";

const items = [
  { href: "#work", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [open, setOpen] = useState(false);

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-volt via-emerald-400 to-violet"
      />
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-4 z-40 mx-auto flex w-[min(100%-2rem,72rem)] items-center justify-between rounded-full border border-line bg-ink/60 px-5 py-3 backdrop-blur-xl"
      >
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight"
        >
          {profile.firstName}
          <span className="text-volt">.</span>
        </a>
        <nav className="hidden items-center gap-1 md:flex">
          {items.map((i) => (
            <a
              key={i.href}
              href={i.href}
              className="rounded-full px-4 py-1.5 text-sm text-fog transition hover:bg-white/5 hover:text-snow"
            >
              {i.label}
            </a>
          ))}
          <a
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
            className="rounded-full px-4 py-1.5 text-sm text-fog transition hover:bg-white/5 hover:text-snow"
          >
            Resume
          </a>
        </nav>
        <a
          href={`mailto:${profile.email}`}
          className="hidden rounded-full bg-volt px-4 py-1.5 text-sm font-semibold text-ink transition hover:scale-105 md:inline-block"
        >
          Say hello
        </a>
        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span
            className={`h-0.5 w-5 bg-snow transition ${open ? "translate-y-1 rotate-45" : ""}`}
          />
          <span
            className={`h-0.5 w-5 bg-snow transition ${open ? "-translate-y-1 -rotate-45" : ""}`}
          />
        </button>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed inset-x-4 top-20 z-40 flex flex-col rounded-3xl border border-line bg-ink-2/95 p-4 backdrop-blur-xl md:hidden"
          >
            {[
              ...items,
              { href: profile.resume, label: "Resume", external: true },
              { href: `mailto:${profile.email}`, label: "Say hello" },
            ].map((i) => (
              <a
                key={i.href}
                href={i.href}
                {...("external" in i && i.external
                  ? { target: "_blank", rel: "noreferrer" }
                  : {})}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 font-display text-2xl font-semibold hover:bg-white/5"
              >
                {i.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}

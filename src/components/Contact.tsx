"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useState } from "react";
import { profile } from "@/data/content";
import { Reveal, SectionLabel } from "./Motion";

function MagneticButton({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 });
  const sy = useSpring(y, { stiffness: 200, damping: 15 });

  return (
    <motion.a
      href={href}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * 0.35);
        y.set((e.clientY - (r.top + r.height / 2)) * 0.35);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{ x: sx, y: sy }}
      whileTap={{ scale: 0.95 }}
      className="relative inline-flex h-40 w-40 items-center justify-center rounded-full bg-volt text-center font-display text-lg font-bold text-ink shadow-[0_0_80px_-10px] shadow-volt sm:h-48 sm:w-48 sm:text-xl"
    >
      {children}
    </motion.a>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);

  return (
    <section
      id="contact"
      className="relative overflow-hidden px-4 pt-28 pb-10 sm:px-8 sm:pt-36"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[40rem] w-[40rem] -translate-x-1/2 animate-blob rounded-full bg-violet/20 blur-[140px]" />
      <div className="relative mx-auto max-w-6xl">
        <SectionLabel index="05">Contact</SectionLabel>
        <div className="grid items-center gap-12 lg:grid-cols-[1.5fr_1fr]">
          <Reveal>
            <h2 className="font-display text-[clamp(3rem,9vw,7.5rem)] font-bold leading-[0.9] tracking-[-0.03em]">
              Get in
              <br />
              <span className="text-volt">touch.</span>
            </h2>
            <p className="mt-8 max-w-md text-lg text-fog">
              {profile.contactLine}
            </p>
            <button
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(profile.email);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1800);
                } catch {
                  window.location.href = `mailto:${profile.email}`;
                }
              }}
              className="mt-6 inline-flex items-center gap-3 rounded-full border border-line px-5 py-2.5 font-mono text-sm transition hover:border-volt"
            >
              {profile.email}
              <span className="text-volt">{copied ? "copied ✓" : "copy"}</span>
            </button>
            <div className="mt-6 flex flex-wrap gap-3">
              {[
                { href: profile.links.linkedin, label: "LinkedIn" },
                { href: profile.links.github, label: "GitHub" },
                { href: profile.resume, label: "Download resume" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold transition hover:border-snow/40 hover:bg-white/5"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.15} className="flex justify-center lg:justify-end">
            <MagneticButton href={`mailto:${profile.email}`}>
              Get in
              <br />
              touch →
            </MagneticButton>
          </Reveal>
        </div>

        <footer className="mt-32 flex flex-col items-center justify-between gap-4 border-t border-line pt-8 text-sm text-fog sm:flex-row">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <div className="flex gap-6">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-volt"
            >
              GitHub
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-volt"
            >
              LinkedIn
            </a>
            <a href={`mailto:${profile.email}`} className="hover:text-volt">
              Email
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}

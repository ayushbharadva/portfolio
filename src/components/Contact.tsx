"use client";

import { useState } from "react";
import { profile } from "@/data/content";
import { Copyright } from "./Copyright";
import { ArrowUpRight } from "./Icons";
import { Section } from "./Section";

export function Contact() {
  const [copied, setCopied] = useState(false);

  return (
    <Section id="contact" label="Contact">
      <h3 className="text-2xl font-semibold tracking-tight text-fg">
        Get in touch
      </h3>
      <p className="mt-3 max-w-md leading-relaxed text-muted">
        {profile.contactLine}
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <a
          href={`mailto:${profile.email}`}
          className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-bg transition hover:opacity-90"
        >
          {profile.email}
        </a>
        <button
          type="button"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(profile.email);
              setCopied(true);
              setTimeout(() => setCopied(false), 1800);
            } catch {
              window.location.href = `mailto:${profile.email}`;
            }
          }}
          className="rounded-full border border-rule px-4 py-2.5 text-sm font-medium text-muted transition hover:border-accent hover:text-accent"
        >
          <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
        </button>
      </div>

      <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
        {[
          { href: profile.links.linkedin, label: "LinkedIn" },
          { href: profile.links.github, label: "GitHub" },
          { href: profile.resume, label: "Download resume" },
        ].map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-fg transition hover:text-accent"
            >
              {link.label}
              <ArrowUpRight />
            </a>
          </li>
        ))}
      </ul>

      {/* On desktop the copyright sits in the fixed sidebar instead */}
      <footer className="mt-24 border-t border-rule pt-6 lg:hidden">
        <Copyright />
      </footer>
    </Section>
  );
}

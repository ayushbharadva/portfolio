"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/content";
import { Copyright } from "./Copyright";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";
import { ThemeToggle } from "./ThemeToggle";

export const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

/** Highlights the last section whose top has passed 35% of the screen; at the very bottom, the last section. */
function useActiveSection() {
  const [active, setActive] = useState(sections[0].id);
  useEffect(() => {
    function update() {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      if (atBottom) {
        setActive(sections[sections.length - 1].id);
        return;
      }
      let current = sections[0].id;
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element && element.getBoundingClientRect().top <= window.innerHeight * 0.35) {
          current = section.id;
        }
      }
      setActive(current);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return active;
}

export function Sidebar() {
  const active = useActiveSection();

  return (
    <header className="pt-16 pb-12 lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[44%] lg:shrink-0 lg:flex-col lg:justify-between lg:py-24">
      <div>
        <h1 className="text-4xl font-semibold tracking-tight text-fg sm:text-5xl">
          {profile.name}
        </h1>
        <p className="mt-4 text-lg font-medium text-fg sm:text-xl">
          {profile.headline}
        </p>
        <p className="mt-1 text-muted">{profile.subline}</p>
        <p className="mt-6 max-w-sm leading-relaxed text-muted">
          {profile.intro}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-bg transition hover:opacity-90"
          >
            View projects
          </a>
          <a
            href="#contact"
            className="rounded-full border border-rule px-5 py-2.5 text-sm font-semibold text-fg transition hover:border-accent hover:text-accent"
          >
            Contact me
          </a>
        </div>

        <nav aria-label="Sections" className="mt-16 hidden lg:block">
          <ul className="space-y-1">
            {sections.map((section) => {
              const isActive = active === section.id;
              return (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`group flex items-center gap-3 py-1.5 text-sm font-medium transition ${
                      isActive ? "text-fg" : "text-muted hover:text-fg"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition ${
                        isActive ? "bg-accent" : "bg-rule group-hover:bg-muted"
                      }`}
                    />
                    {section.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <div className="mt-10 lg:mt-0">
        <div className="flex items-center gap-1">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="rounded-full p-2 text-muted transition hover:bg-accent-soft hover:text-fg"
          >
            <GitHubIcon />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="rounded-full p-2 text-muted transition hover:bg-accent-soft hover:text-fg"
          >
            <LinkedInIcon />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="rounded-full p-2 text-muted transition hover:bg-accent-soft hover:text-fg"
          >
            <MailIcon />
          </a>
          <a
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
            className="ml-2 rounded-full px-3 py-1.5 text-sm font-medium text-muted transition hover:bg-accent-soft hover:text-fg"
          >
            Resume
          </a>
          <span className="ml-auto lg:ml-2">
            <ThemeToggle />
          </span>
        </div>
        <Copyright className="mt-4 hidden pl-2 lg:block" />
      </div>
    </header>
  );
}

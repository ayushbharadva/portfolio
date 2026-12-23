"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { profile } from "@/data/content";

const sections = [
  { id: "experience", label: "Experience" },
  { id: "work", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

/** The last section whose top has passed 40% of the screen. At the very bottom it is always the last one. */
function useCurrentSection(home: boolean) {
  const [current, setCurrent] = useState("");
  useEffect(() => {
    if (!home) return setCurrent("");
    const update = () => {
      const { innerHeight, scrollY } = window;
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) return setCurrent("contact");
      const passed = sections.filter(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= innerHeight * 0.4);
      setCurrent(passed.at(-1)?.id ?? "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [home]);
  return current;
}

const style =
  "flex min-h-11 items-center rounded-full px-2 text-muted transition-colors hover:text-fg aria-[current]:text-signal sm:px-3";

export function NavLinks() {
  const current = useCurrentSection(usePathname() === "/");
  return (
    <ul className="flex text-[0.8125rem] font-semibold sm:text-[0.9375rem]">
      {sections.map(({ id, label }) => (
        <li key={id}>
          <Link href={`/#${id}`} aria-current={current === id ? "location" : undefined} className={style}>
            {label}
          </Link>
        </li>
      ))}
      <li className="hidden sm:block">
        <a href={profile.resume} className={style}>
          Resume
        </a>
      </li>
    </ul>
  );
}

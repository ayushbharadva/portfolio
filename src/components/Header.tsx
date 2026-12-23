import Link from "next/link";
import { profile } from "@/data/content";
import { NavLinks } from "./NavLinks";
import { ThemeToggle } from "./ThemeToggle";

/** A floating menu, so each block of colour can run to the edges of the screen. */
export function Header() {
  return (
    <header className="no-print pointer-events-none fixed inset-x-0 top-3 z-30 px-3 sm:top-4">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:pointer-events-auto focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-signal focus:px-4 focus:py-2 focus:text-on-signal"
      >
        Skip to content
      </a>
      <div className="zone zone-pill pointer-events-auto mx-auto flex h-13 max-w-fit items-center gap-1 rounded-full pr-1.5 pl-3 shadow-[0_10px_30px_-10px_rgb(29_10_31/0.5)] sm:gap-4 sm:pl-6">
        <Link href="/" className="display flex min-h-11 items-center text-[1.0625rem] max-[380px]:hidden">
          <span className="hidden md:inline">{profile.name}</span>
          <span aria-hidden className="md:hidden">
            AB
          </span>
          <span className="sr-only md:hidden">{profile.name}</span>
        </Link>
        <nav aria-label="Main">
          <NavLinks />
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}

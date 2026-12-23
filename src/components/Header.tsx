import Link from "next/link";
import { profile } from "@/data/content";
import { NavLinks } from "./NavLinks";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  return (
    <header className="no-print sticky top-0 z-30 border-b border-rule bg-bg/85 backdrop-blur-md">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-signal focus:px-4 focus:py-2 focus:text-on-signal"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-[78rem] flex-wrap items-center gap-x-8 px-5 sm:h-16 sm:flex-nowrap sm:px-8">
        <Link href="/" className="flex min-h-12 items-center text-[1.0625rem] font-semibold tracking-tight sm:min-h-0">
          {profile.name}
        </Link>
        <nav aria-label="Main" className="order-3 -mx-2 w-[calc(100%+1rem)] pb-2 sm:order-none sm:mx-0 sm:ml-auto sm:w-auto sm:pb-0">
          <NavLinks />
        </nav>
        <span className="ml-auto flex sm:ml-0">
          <ThemeToggle />
        </span>
      </div>
    </header>
  );
}

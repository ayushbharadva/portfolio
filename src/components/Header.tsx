import Link from "next/link";
import { profile } from "@/data/content";
import { NavLinks } from "./NavLinks";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  return (
    <header className="no-print sticky top-0 z-30 border-b border-rule bg-bg/85 backdrop-blur-lg">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-fg focus:px-4 focus:py-2 focus:text-bg">
        Skip to content
      </a>
      <div className="wrap flex h-15 items-center gap-2 sm:gap-6">
        <Link href="/" className="flex min-h-11 items-center font-medium max-[359px]:hidden">
          <span className="hidden sm:inline">{profile.name}</span>
          <span aria-hidden className="sm:hidden">
            AB
          </span>
          <span className="sr-only sm:hidden">{profile.name}</span>
        </Link>
        <nav aria-label="Main" className="ml-auto max-[359px]:-ml-1.5">
          <NavLinks />
        </nav>
        <span className="max-[359px]:ml-auto">
          <ThemeToggle />
        </span>
      </div>
    </header>
  );
}

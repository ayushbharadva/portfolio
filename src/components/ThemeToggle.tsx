"use client";

import { lightsOn, setLights } from "@/lib/lights";

/** The light switch. Its icon follows the dark: variant, so it needs no state. */
export function ThemeToggle() {
  return (
    <button
      type="button"
      aria-label="Switch the lights on or off"
      onClick={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        setLights(!lightsOn(), { x: box.left + box.width / 2, y: box.top + box.height / 2 });
      }}
      className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#ffc022] text-[#1d0a1f] transition-transform hover:scale-105 dark:bg-[#1d0a1f] dark:text-[#ffc022]"
    >
      <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 18h6M10 21.5h4M8.5 15.5c-1.8-1.2-3-3.2-3-5.5a6.5 6.5 0 0 1 13 0c0 2.3-1.2 4.3-3 5.5Z" />
      </svg>
    </button>
  );
}

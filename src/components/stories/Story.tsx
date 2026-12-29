"use client";

import { useEffect, useRef, useState } from "react";
import type { Project } from "@/data/content";
import { ChessPalStory } from "./ChessPalStory";
import { PatchPilotStory } from "./PatchPilotStory";
import { PworkStory } from "./PworkStory";

const pictures: Record<string, { Picture: (props: { stage: number }) => React.ReactNode; haze: string }> = {
  pwork: { Picture: PworkStory, haze: "haze haze-warm" },
  patchpilot: { Picture: PatchPilotStory, haze: "haze" },
  chesspal: { Picture: ChessPalStory, haze: "haze haze-warm" },
};

/**
 * A project told in stages. On a wide screen the picture stays put and changes as the text scrolls past.
 * On a phone every second stage carries its own picture. The text says everything the pictures show.
 */
export function Story({ project }: { project: Pick<Project, "slug" | "story"> }) {
  const { Picture, haze } = pictures[project.slug];
  const [stage, setStage] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    if (!list.current) return;
    const items = [...list.current.children];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setStage(items.indexOf(entry.target));
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-x-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.75fr)]">
      <ol ref={list} className="space-y-10 lg:space-y-0">
        {project.story.map((part, i) => (
          <li key={part.title} className="flex flex-col justify-center lg:min-h-[62vh] print:min-h-0">
            <div className={`border-l-2 pl-5 transition-colors duration-500 ${i === stage ? "lg:border-signal" : "lg:border-rule"} border-rule`}>
              <h4 className={`display text-[1.375rem] transition-colors duration-500 ${i === stage ? "" : "lg:text-muted"}`}>{part.title}</h4>
              <p className="mt-2.5 max-w-[30rem] text-[1.0625rem] text-muted">{part.text}</p>
            </div>
            {i % 2 ? (
              <div aria-hidden className={`${haze} mt-6 p-3 sm:p-8 lg:hidden`}>
                <Picture stage={i} />
              </div>
            ) : null}
          </li>
        ))}
      </ol>
      <div aria-hidden className="hidden lg:block print:hidden">
        <div className={`${haze} sticky top-[max(6rem,calc(50vh-19.5rem))] h-[min(39rem,calc(100vh-8rem))] p-6 xl:p-10`}>
          <Picture stage={stage} />
        </div>
      </div>
    </div>
  );
}

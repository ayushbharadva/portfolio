import Image from "next/image";
import Link from "next/link";
import { libraries, projects, type Project } from "@/data/content";
import learnShot from "@/images/chesspal-learn.webp";
import wrongShot from "@/images/chesspal-wrong-move.webp";
import { plates } from "./figures/plates";
import { ArrowOut } from "./Icons";

const panel = "rounded-xl bg-surface p-4 shadow-[0_18px_40px_-18px_rgb(5_12_50/0.6)] sm:p-5";

function PatchPilotPicture() {
  return (
    <div className="mx-auto flex h-full w-full max-w-[34rem] flex-col justify-center gap-3 p-5 sm:p-10">
      <p className="mb-2 text-[1.0625rem] font-medium text-white sm:text-[1.25rem]">Forgot password emails not sending. What is the fix?</p>
      <div className={`${panel} opacity-90`}>
        <p className="text-[0.875rem] font-medium text-bad">Stale since release 1.9</p>
        <p className="mt-1 text-muted line-through">Run flush_mail_queue every 30 minutes.</p>
      </div>
      <div className={panel}>
        <p className="text-[0.875rem] font-medium text-signal">The answer</p>
        <p className="mt-1 text-[1.0625rem] font-medium">Nothing to run by hand. Password emails now go through the SendGrid API.</p>
        <p className="mt-3 border-t border-rule pt-3 text-[0.875rem] text-muted">Evidence: incident report, release notes for 1.9</p>
      </div>
    </div>
  );
}

function ChessPalPicture() {
  return (
    <div className="flex h-full max-h-[22rem] items-start justify-center gap-[6%] overflow-hidden px-6 pt-9 sm:px-8">
      {[
        { src: wrongShot, alt: "ChessPal after a wrong move: the opponent's reply is shown and one line explains it" },
        { src: learnShot, alt: "ChessPal's Learn tab with the first lesson" },
      ].map((shot, i) => (
        <Image
          key={shot.alt}
          src={shot.src}
          alt={shot.alt}
          sizes="(min-width: 1024px) 14rem, 40vw"
          className={`w-[42%] max-w-56 rounded-[1.2rem] border-[5px] border-[#12151d] shadow-[0_18px_40px_-14px_rgb(5_12_50/0.6)] ${i ? "mt-9" : ""}`}
        />
      ))}
    </div>
  );
}

const pictures: Record<string, React.ReactNode> = { patchpilot: <PatchPilotPicture />, chesspal: <ChessPalPicture /> };

/** The first project gets the full width, with its picture beside it. The others stack picture over text, two to a row. */
function Card({ project, lead }: { project: Project; lead: boolean }) {
  return (
    <article className={`group relative ${lead ? "grid grid-cols-[minmax(0,1fr)] items-center gap-x-14 gap-y-7 lg:col-span-2 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]" : "flex flex-col gap-7"}`}>
      <div className={`overflow-hidden ${plates[project.slug]} ${lead ? "min-h-[24rem] lg:min-h-[29rem]" : "h-[22rem]"} grid grid-cols-[minmax(0,1fr)]`}>
        <div className="min-w-0 transition-transform duration-500 ease-out group-focus-within:-translate-y-1.5 group-hover:-translate-y-1.5 motion-reduce:transform-none">{pictures[project.slug]}</div>
      </div>
      <div>
        <h3 className={`display ${lead ? "text-4xl" : "text-3xl"}`}>
          <Link href={`/work/${project.slug}`} className="after:absolute after:inset-0">
            {project.name}
          </Link>
        </h3>
        <p className="mt-1.5 text-muted">{project.kind}</p>
        <p className={`mt-4 max-w-[52ch] ${lead ? "text-[1.125rem]" : ""}`}>{project.line}</p>
        <p className="mt-4 text-[0.9375rem] text-muted">{project.stack.join(", ")}</p>
        <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-medium">
          <span className="text-signal underline decoration-transparent decoration-[1.5px] underline-offset-4 transition-colors group-hover:decoration-current">Try it and read how it works</span>
          {project.live ? (
            <a href={project.live} className="link relative z-10 inline-flex items-center gap-1">
              Live site <ArrowOut />
              <span className="sr-only">for {project.name}</span>
            </a>
          ) : (
            <span className="font-normal text-muted">{project.status}</span>
          )}
        </p>
      </div>
    </article>
  );
}

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="border-t border-rule">
      <div className="mx-auto max-w-[78rem] px-5 py-20 sm:px-8 lg:py-28">
        <h2 id="work-title" className="display text-4xl sm:text-5xl">
          Projects
        </h2>
        <p className="mt-4 max-w-[56ch] text-[1.125rem] text-muted">
          Each page has a part of the project you can use, the decisions behind it, and what it can&apos;t do yet.
        </p>
        <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-16 lg:grid-cols-2 lg:gap-y-20">
          {projects.map((project, i) => (
            <Card key={project.slug} project={project} lead={i === 0} />
          ))}
        </div>
        {libraries.map((library) => (
          <article key={library.name} className="card mt-16 grid grid-cols-[minmax(0,1fr)] gap-x-14 gap-y-5 p-6 sm:p-8 lg:mt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
            <div>
              <h3 className="display text-2xl [overflow-wrap:anywhere]">{library.name}</h3>
              <p className="mt-1.5 text-muted">
                {library.kind}, {library.status}
              </p>
              <code className="mt-4 inline-block max-w-full overflow-x-auto rounded-lg bg-inset px-3 py-2 font-mono text-[0.8125rem] whitespace-nowrap">npm i {library.name}</code>
            </div>
            <div>
              <p className="max-w-[62ch]">{library.line}</p>
              <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-medium">
                <a href={library.npm} className="link inline-flex items-center gap-1">
                  View on npm <ArrowOut />
                </a>
                <a href={library.repo} className="link inline-flex items-center gap-1">
                  Read the code <ArrowOut />
                </a>
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

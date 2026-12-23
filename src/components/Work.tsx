import Image from "next/image";
import Link from "next/link";
import { libraries, projects, type Project } from "@/data/content";
import learnShot from "@/images/chesspal-learn.webp";
import wrongShot from "@/images/chesspal-wrong-move.webp";
import { figures } from "./figures";
import { zones } from "./figures/plates";
import { ArrowOut } from "./Icons";

function Phones() {
  return (
    <div className="mt-12 hidden justify-center gap-5 lg:flex">
      {[
        { src: wrongShot, alt: "ChessPal after a wrong move: the opponent's reply is shown and one line explains it" },
        { src: learnShot, alt: "ChessPal's Learn tab with the first lesson" },
      ].map((shot, i) => (
        <Image key={shot.alt} src={shot.src} alt={shot.alt} sizes="13rem" className={`h-auto w-[47%] max-w-52 rounded-[1.2rem] border-[5px] border-[#1d0a1f] ${i ? "mt-12 rotate-3" : "-rotate-3"}`} />
      ))}
    </div>
  );
}

/** A project owns the full width: its name, what it does, and a part of it you can use right here. */
function Panel({ project, first }: { project: Project; first: boolean }) {
  const id = `${project.slug}-name`;
  return (
    <article id={project.slug} aria-labelledby={id} className={`zone ${zones[project.slug]} panel`}>
      <div className="wrap pt-20 pb-32 lg:pt-28 lg:pb-40">
        {first ? (
          <h2 id="work-title" className="display mb-10 text-3xl lg:mb-14">
            Personal projects
          </h2>
        ) : null}
        <h3 id={id} className="giant drift-in text-[14.2vw] sm:text-[min(14.4vw,15.5rem)]">
          <Link href={`/work/${project.slug}`} className="block">
            {project.name}
          </Link>
        </h3>
        <div className={`mt-10 grid grid-cols-[minmax(0,1fr)] gap-x-14 gap-y-10 lg:mt-14 ${first ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,2.1fr)]" : "lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)]"}`}>
          <div className={first ? "" : "lg:order-last"}>
            <p className="display text-[clamp(1.5rem,2.2vw,2rem)]">{project.kind}</p>
            <p className="mt-4 text-[1.1875rem] leading-normal">{project.line}</p>
            <p className="mt-4 text-muted">{project.stack.join(", ")}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href={`/work/${project.slug}`} className="btn btn-solid">
                How it works<span className="sr-only">: {project.name}</span>
              </Link>
              {project.live ? (
                <a href={project.live} className="btn btn-line">
                  Live app <ArrowOut />
                </a>
              ) : (
                <a href={project.repo} className="btn btn-line">
                  Code <ArrowOut />
                </a>
              )}
            </div>
            {first ? (
              <dl className="mt-12 hidden space-y-6 lg:block">
                {project.numbers.map((n) => (
                  <div key={n.label} className="flex flex-col-reverse">
                    <dt className="max-w-[30ch] text-muted">{n.label}</dt>
                    <dd className="giant text-[3.25rem] leading-none!">{n.value}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <Phones />
            )}
          </div>
          <div className="self-start rounded-[1.75rem] bg-surface p-4 sm:p-8 lg:p-10">
            <h4 className="display text-[clamp(1.625rem,2.6vw,2.375rem)]">{project.figure.title}</h4>
            <div className="@container mt-6">{figures[project.slug]}</div>
            <p className="mt-6 max-w-[74ch] text-[0.9375rem] text-muted">{project.figure.note}</p>
          </div>
        </div>
      </div>
    </article>
  );
}

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title">
      {projects.map((project, i) => (
        <Panel key={project.slug} project={project} first={i === 0} />
      ))}
      {libraries.map((library) => (
        <article key={library.name} className="zone zone-ink panel">
          <div className="wrap pt-20 pb-28 lg:pt-24 lg:pb-32">
            <p className="text-[1.125rem] text-muted">
              {library.kind}, {library.status}
            </p>
            <h3 className="giant mt-4 text-[clamp(1.55rem,5.9vw,6.5rem)] leading-[1.05]!">{library.name}</h3>
            <div className="mt-8 grid grid-cols-[minmax(0,1fr)] items-start gap-x-14 gap-y-6 lg:grid-cols-2">
              <p className="max-w-[42rem] text-[1.1875rem] leading-normal">{library.line}</p>
              <div>
                <code className="inline-block max-w-full overflow-x-auto rounded-xl bg-inset px-4 py-3 font-mono text-[0.9375rem] whitespace-nowrap">npm i {library.name}</code>
                <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
                  <a href={library.npm} className="link inline-flex items-center gap-1">
                    View on npm <ArrowOut />
                  </a>
                  <a href={library.repo} className="link inline-flex items-center gap-1">
                    Read the code <ArrowOut />
                  </a>
                </p>
              </div>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

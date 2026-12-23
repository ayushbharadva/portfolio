import Link from "next/link";
import { libraries, projects } from "@/data/content";
import { ArrowOut } from "./Icons";
import { Story } from "./stories/Story";

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="border-t border-rule">
      <div className="wrap py-20 lg:py-28">
        <h2 id="work-title" className="display text-[clamp(1.875rem,3vw,2.5rem)]">
          Personal projects
        </h2>
        {projects.map((project) => (
          <article key={project.slug} id={project.slug} aria-labelledby={`${project.slug}-name`} className="mt-14 border-t border-rule pt-10 first-of-type:border-0 first-of-type:pt-0 lg:mt-20 lg:pt-16">
            <div className="grid grid-cols-[minmax(0,1fr)] items-end gap-x-16 gap-y-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.75fr)]">
              <div>
                <h3 id={`${project.slug}-name`} className="display text-[clamp(2.25rem,4vw,3.25rem)]">
                  <Link href={`/work/${project.slug}`} className="transition-colors hover:text-signal">
                    {project.name}
                  </Link>
                </h3>
                <p className="mt-1 text-muted">{project.kind}</p>
              </div>
              <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
                <p className="max-w-[34rem] text-[1.1875rem] leading-normal">{project.line}</p>
                <div className="flex flex-wrap gap-2.5">
                  <Link href={`/work/${project.slug}`} className="btn btn-solid">
                    Try it<span className="sr-only">: {project.name}</span>
                  </Link>
                  <a href={project.live ?? project.repo} className="btn btn-line">
                    {project.live ? "Live app" : "Code"} <ArrowOut />
                  </a>
                </div>
              </div>
            </div>
            <div className="mt-10 lg:mt-12">
              <Story project={{ slug: project.slug, story: project.story }} />
            </div>
            <dl className="mt-12 grid gap-x-16 gap-y-6 sm:grid-cols-3 lg:mt-8">
              {project.numbers.map((n) => (
                <div key={n.label} className="flex flex-col-reverse justify-end border-t border-rule pt-4">
                  <dt className="mt-1 max-w-[30ch] text-muted">{n.label}</dt>
                  <dd className="display text-[1.875rem]">{n.value}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}

        {libraries.map((library) => (
          <article key={library.name} className="mt-20 grid grid-cols-[minmax(0,1fr)] gap-x-16 gap-y-5 border-t border-rule pt-10 lg:mt-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.75fr)] lg:pt-14">
            <div>
              <h3 className="display text-[1.5rem] [overflow-wrap:anywhere]">{library.name}</h3>
              <p className="mt-1 text-muted">
                {library.kind}, {library.status}
              </p>
            </div>
            <div>
              <p className="max-w-[42rem] text-[1.0625rem]">{library.line}</p>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 font-medium">
                <code className="max-w-full overflow-x-auto rounded-lg bg-inset px-3 py-2 font-mono text-[0.8125rem] font-normal whitespace-nowrap">npm i {library.name}</code>
                <a href={library.npm} className="link inline-flex items-center gap-1">
                  View on npm <ArrowOut />
                </a>
                <a href={library.repo} className="link inline-flex items-center gap-1">
                  Read the code <ArrowOut />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

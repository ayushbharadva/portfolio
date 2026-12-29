import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import { ChessPalApp } from "@/components/chesspal/ChessPalApp";
import { figures } from "@/components/figures";
import { ArrowOut } from "@/components/Icons";
import { PatchPilotShot, PworkShot } from "@/components/Shots";
import { projectData, StructuredData } from "@/components/StructuredData";
import { profile, projects } from "@/data/content";

type Props = { params: Promise<{ slug: string }> };

/** What sits in the middle of each project page. */
const inside: Record<string, React.ReactNode> = { pwork: <PworkShot />, patchpilot: <PatchPilotShot />, chesspal: <ChessPalApp /> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const title = `${project.name}: ${project.kind}`;
  const url = `/work/${slug}`;
  return {
    title,
    description: project.line,
    alternates: { canonical: url },
    openGraph: { title, description: project.line, url, siteName: profile.name, type: "article" },
    twitter: { card: "summary_large_image", title, description: project.line },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const at = projects.findIndex((p) => p.slug === slug);
  if (at < 0) notFound();
  const project = projects[at];
  const next = projects[(at + 1) % projects.length];

  return (
    <article>
      <StructuredData data={projectData(project)} />
      <header className="wrap pt-10 lg:pt-14">
        <Link href="/#work" className="link text-muted">
          All projects
        </Link>
        <div className="mt-8 grid grid-cols-[minmax(0,1fr)] items-end gap-x-16 gap-y-7 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]">
          <div>
            <h1 className="display text-[clamp(2.375rem,5.2vw,4.25rem)] leading-[1.06]!">{project.name}</h1>
            <p className="mt-5 max-w-[42rem] text-[1.1875rem] leading-normal sm:text-[1.375rem]">{project.line}</p>
          </div>
          <div className="flex flex-wrap gap-2.5 lg:justify-end">
            {project.live ? (
              <a className="btn btn-solid" href={project.live.url}>
                {project.live.page} <ArrowOut />
              </a>
            ) : null}
            <a className={`btn ${project.live ? "btn-line" : "btn-solid"}`} href={project.repo}>
              Read the code <ArrowOut />
            </a>
          </div>
        </div>
        <section aria-labelledby="figure-title" className={`${slug === "patchpilot" ? "haze" : "haze haze-warm"} mt-12 p-2.5 sm:p-8 lg:mt-16 lg:p-12`}>
          <div className="window mx-auto max-w-[66rem] p-4 sm:p-8">
            <h2 id="figure-title" className="display text-[1.5rem]">
              {project.figure.title}
            </h2>
            <div className="@container mt-6">{figures[slug]}</div>
            <p className="mt-6 max-w-[74ch] border-t border-rule pt-4 text-[0.9375rem] text-muted">{project.figure.note}</p>
          </div>
        </section>
      </header>

      <div className="wrap pt-14 pb-20 lg:pt-20 lg:pb-28">
        <dl className="grid gap-x-16 gap-y-6 sm:grid-cols-3">
          {project.numbers.map((n) => (
            <div key={n.label} className="flex flex-col-reverse justify-end border-t border-rule pt-4">
              <dt className="mt-1 max-w-[30ch] text-muted">{n.label}</dt>
              <dd className="display text-[1.875rem] whitespace-nowrap">{n.value}</dd>
            </div>
          ))}
          {[
            ["Status", project.status],
            ["When", project.when],
            ["Built with", project.stack.join(", ")],
          ].map(([label, value]) => (
            <div key={label} className="border-t border-rule pt-4">
              <dt className="font-medium">{label}</dt>
              <dd className="mt-1 text-muted">{value}</dd>
            </div>
          ))}
        </dl>
        {project.blocks.map((block, i) => (
          <Fragment key={block.heading}>
            <section className="mt-14 grid grid-cols-[minmax(0,1fr)] gap-x-16 gap-y-4 border-t border-rule pt-8 lg:mt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.75fr)] lg:pt-10">
              <h2 className="display text-[1.625rem]">{block.heading}</h2>
              {block.text ? <p className="max-w-[44rem] text-[1.1875rem] leading-relaxed">{block.text}</p> : null}
              {block.items ? (
                <ul className="max-w-[44rem] space-y-4 text-[1.0625rem]">
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </section>
            {i === 1 ? inside[slug] : null}
          </Fragment>
        ))}
      </div>

      <nav aria-label="Next project" className="border-t border-rule">
        <Link href={`/work/${next.slug}`} className="group wrap block py-14 lg:py-20">
          <span className="text-muted">Next project</span>
          <span className="display mt-2 block text-[clamp(2.25rem,4vw,3.25rem)] transition-colors group-hover:text-signal">{next.name}</span>
          <span className="mt-3 block max-w-[44rem] text-[1.0625rem] text-muted">{next.line}</span>
        </Link>
      </nav>
    </article>
  );
}

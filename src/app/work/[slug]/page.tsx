import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import { figures } from "@/components/figures";
import { zones } from "@/components/figures/plates";
import { ArrowOut } from "@/components/Icons";
import { Shots } from "@/components/Shots";
import { projectData, StructuredData } from "@/components/StructuredData";
import { profile, projects } from "@/data/content";

type Props = { params: Promise<{ slug: string }> };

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
      <header className={`zone ${zones[slug]}`}>
        <div className="wrap pt-28 pb-28 lg:pb-36">
          <Link href="/#work" className="link font-semibold">
            All projects
          </Link>
          <h1 className="giant mt-6 text-[14.2vw] sm:text-[min(14.4vw,15.5rem)]">{project.name}</h1>
          <div className="mt-9 grid grid-cols-[minmax(0,1fr)] items-end gap-x-14 gap-y-7 lg:mt-12 lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)]">
            <p className="display text-[clamp(1.5rem,2.9vw,2.75rem)] leading-[1.18]!">{project.line}</p>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              {project.live ? (
                <a className="btn btn-solid" href={project.live}>
                  Open the live app <ArrowOut />
                </a>
              ) : null}
              <a className={`btn ${project.live ? "btn-line" : "btn-solid"}`} href={project.repo}>
                Read the code <ArrowOut />
              </a>
            </div>
          </div>
          <section aria-labelledby="figure-title" className="mt-14 rounded-[1.75rem] bg-surface p-4 sm:p-8 lg:mt-20 lg:p-12">
            <h2 id="figure-title" className="display text-[clamp(1.625rem,3vw,2.75rem)]">
              {project.figure.title}
            </h2>
            <div className="@container mt-7">{figures[slug]}</div>
            <p className="mt-6 max-w-[74ch] text-[0.9375rem] text-muted">{project.figure.note}</p>
          </section>
        </div>
      </header>

      <div className="zone zone-ink panel">
        <dl className="wrap grid grid-cols-[minmax(0,1fr)] gap-x-14 gap-y-10 pt-16 pb-28 sm:grid-cols-3 lg:pt-24 lg:pb-32">
          {project.numbers.map((n) => (
            <div key={n.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-3 max-w-[30ch] text-[1.0625rem] text-muted">{n.label}</dt>
              <dd className="giant text-[clamp(2.5rem,5vw,5.25rem)] whitespace-nowrap">{n.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="zone zone-paper panel">
        <div className="wrap pt-16 pb-32 lg:pt-28 lg:pb-40">
          <dl className="grid gap-x-14 gap-y-5 text-[1.0625rem] sm:grid-cols-3">
            {[
              ["Status", project.status],
              ["When", project.when],
              ["Built with", project.stack.join(", ")],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="font-semibold">{label}</dt>
                <dd className="text-muted">{value}</dd>
              </div>
            ))}
          </dl>
          {project.blocks.map((block, i) => (
            <Fragment key={block.heading}>
              <section className="mt-14 grid grid-cols-[minmax(0,1fr)] gap-x-14 gap-y-4 border-t-2 border-rule pt-8 lg:mt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
                <h2 className="display text-[clamp(1.75rem,3vw,2.75rem)]">{block.heading}</h2>
                {block.text ? <p className="max-w-[44rem] text-[1.1875rem] leading-relaxed lg:text-[1.3125rem]">{block.text}</p> : null}
                {block.items ? (
                  <ul className="max-w-[44rem] space-y-5 text-[1.125rem]">
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
              {i === 1 ? <Shots slug={slug} zone={zones[slug]} /> : null}
            </Fragment>
          ))}
        </div>
      </div>

      <nav aria-label="Next project" className={`zone ${zones[next.slug]} panel`}>
        <Link href={`/work/${next.slug}`} className="wrap block pt-16 pb-20 lg:pt-24 lg:pb-28">
          <span className="display text-[1.375rem]">Next project</span>
          <span className="giant mt-4 block text-[14.2vw] sm:text-[min(14.4vw,15.5rem)]">{next.name}</span>
          <span className="mt-6 block max-w-[44rem] text-[1.1875rem]">{next.line}</span>
        </Link>
      </nav>
    </article>
  );
}

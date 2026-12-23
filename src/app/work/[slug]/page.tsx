import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import { figures } from "@/components/figures";
import { plates } from "@/components/figures/plates";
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
      <header className="mx-auto max-w-[78rem] px-5 pt-8 pb-10 sm:px-8 lg:pt-14 lg:pb-14">
        <Link href="/#work" className="link text-muted">
          All projects
        </Link>
        <div className="mt-5 gap-x-16 lg:flex lg:items-end lg:justify-between">
          <h1 className="display text-[clamp(2.75rem,9vw,5.5rem)]">{project.name}</h1>
          <p className="mt-5 max-w-[34rem] text-[1.25rem] leading-snug lg:mt-0 lg:text-[1.375rem]">{project.line}</p>
        </div>
        <div className="mt-7 flex flex-wrap gap-3">
          {project.live ? (
            <a className="btn btn-solid" href={project.live}>
              Open the live app <ArrowOut />
            </a>
          ) : null}
          <a className="btn btn-line" href={project.repo}>
            Read the code <ArrowOut />
          </a>
        </div>
      </header>

      <section aria-labelledby="figure-title" className="mx-auto max-w-[78rem] px-2 sm:px-8">
        <div className={`${plates[slug]} p-2.5 sm:p-8 lg:p-10`}>
          <div className="rounded-2xl bg-surface p-4 shadow-[0_24px_60px_-20px_rgb(5_12_50/0.55)] sm:p-8">
            <h2 id="figure-title" className="display text-3xl">
              {project.figure.title}
            </h2>
            <div className="mt-6">{figures[slug]}</div>
            <p className="mt-6 border-t border-rule pt-5 text-[0.9375rem] text-muted">
              <span className="block max-w-[74ch]">{project.figure.note}</span>
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-[78rem] grid-cols-[minmax(0,1fr)] gap-x-16 gap-y-12 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:py-24">
        <dl className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          {project.numbers.map((n) => (
            <div key={n.label} className="flex flex-col-reverse">
              <dt className="max-w-[26ch] text-muted">{n.label}</dt>
              <dd className="display text-4xl">{n.value}</dd>
            </div>
          ))}
          <div className="border-t border-rule pt-5">
            <dt className="font-semibold">Status</dt>
            <dd className="text-muted">{project.status}</dd>
          </div>
          <div>
            <dt className="font-semibold">When</dt>
            <dd className="text-muted">{project.when}</dd>
          </div>
          <div>
            <dt className="font-semibold">Built with</dt>
            <dd className="text-muted">{project.stack.join(", ")}</dd>
          </div>
        </dl>

        <div className="space-y-12">
          {project.blocks.map((block, i) => (
            <Fragment key={block.heading}>
              <section>
                <h2 className="display text-2xl">{block.heading}</h2>
                {block.text ? <p className="mt-3 max-w-[64ch] text-[1.125rem]">{block.text}</p> : null}
                {block.items ? (
                  <ul className="mt-3 max-w-[66ch] list-disc space-y-3 pl-5 text-[1.0625rem] marker:text-signal">
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
              {i === 1 ? <Shots slug={slug} /> : null}
            </Fragment>
          ))}
        </div>
      </div>

      <nav aria-label="Next project" className="border-t border-rule">
        <div className="mx-auto max-w-[78rem] px-5 py-12 sm:px-8">
          <Link href={`/work/${next.slug}`} className="group block">
            <span className="text-muted">Next project</span>
            <span className="display mt-1 block text-4xl group-hover:text-signal">{next.name}</span>
            <span className="mt-1 block max-w-[60ch] text-muted">{next.line}</span>
          </Link>
        </div>
      </nav>
    </article>
  );
}

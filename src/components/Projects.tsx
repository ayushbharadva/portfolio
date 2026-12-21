import { featuredProject, projects, type Project } from "@/data/content";
import { ArrowUpRight } from "./Icons";
import { Section } from "./Section";
import { TagList } from "./Tag";

function StatusBadge({ status }: { status?: string }) {
  if (!status) return null;
  return (
    <span className="rounded-full border border-rule px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-muted">
      {status}
    </span>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  const links = [
    { href: project.repo, label: "Code" },
    ...(project.live ? [{ href: project.live, label: "Live demo" }] : []),
  ];
  return (
    <div className="flex gap-5 text-sm font-semibold">
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-fg transition hover:text-accent"
        >
          {link.label}
          <ArrowUpRight />
          <span className="sr-only">for {project.name} (opens in a new tab)</span>
        </a>
      ))}
    </div>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h5 className="font-mono text-xs uppercase tracking-wider text-accent">
      {children}
    </h5>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-2.5">
      {items.map((item) => (
        <li
          key={item}
          className="relative pl-4 leading-relaxed text-muted before:absolute before:top-[0.7em] before:left-0 before:h-1 before:w-1 before:rounded-full before:bg-accent"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  const study = project.caseStudy;
  if (!study) return null;
  return (
    <article className="rounded-2xl border border-rule bg-surface p-6 sm:p-8">
      <p className="font-mono text-xs uppercase tracking-wider text-muted">
        Featured project
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <h3 className="text-2xl font-semibold tracking-tight text-fg">
          {project.name}
        </h3>
        <StatusBadge status={project.status} />
      </div>
      <p className="mt-1 text-sm text-muted">{project.kind}</p>
      <p className="mt-5 leading-relaxed text-fg">{project.blurb}</p>

      <div className="mt-8 space-y-8">
        <div>
          <SubHeading>Problem</SubHeading>
          <p className="mt-3 leading-relaxed text-muted">{study.problem}</p>
        </div>
        <div>
          <SubHeading>What it does</SubHeading>
          <p className="mt-3 leading-relaxed text-muted">{study.whatItDoes}</p>
        </div>
        <div>
          <SubHeading>Architecture</SubHeading>
          <ol className="mt-4 space-y-2">
            {study.architecture.map((step, index) => (
              <li key={step} className="flex items-center gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-soft font-mono text-xs text-accent">
                  {index + 1}
                </span>
                <span className="flex-1 rounded-lg border border-rule px-3 py-2 text-sm text-fg">
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <SubHeading>Key decisions</SubHeading>
          <BulletList items={study.decisions} />
        </div>
        <div>
          <SubHeading>Challenges</SubHeading>
          <BulletList items={study.challenges} />
        </div>
        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <SubHeading>Testing</SubHeading>
            <p className="mt-3 leading-relaxed text-muted">{study.testing}</p>
          </div>
          <div>
            <SubHeading>Honest limits</SubHeading>
            <p className="mt-3 leading-relaxed text-muted">{study.limits}</p>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <TagList tags={project.stack} />
      </div>
      <div className="mt-6">
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

function OtherProject({ project }: { project: Project }) {
  return (
    <article className="border-t border-rule py-6">
      <div className="flex flex-wrap items-center gap-3">
        <h4 className="font-semibold text-fg">{project.name}</h4>
        <StatusBadge status={project.status} />
      </div>
      <p className="mt-1 text-sm text-muted">{project.kind}</p>
      <p className="mt-3 leading-relaxed text-muted">{project.blurb}</p>
      <p className="mt-3 font-mono text-xs text-muted">
        {project.stack.join(" · ")}
      </p>
      <div className="mt-4">
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <Section id="projects" label="Projects">
      <FeaturedProject project={featuredProject} />
      <h3 className="mt-14 mb-2 text-lg font-semibold text-fg">Other work</h3>
      {projects.map((project) => (
        <OtherProject key={project.name} project={project} />
      ))}
    </Section>
  );
}

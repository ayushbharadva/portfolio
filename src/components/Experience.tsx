import { education, experience } from "@/data/content";
import { Section } from "./Section";
import { TagList } from "./Tag";

export function Experience() {
  return (
    <Section id="experience" label="Experience">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-xl font-semibold text-fg">
          {experience.title} · {experience.company}
        </h3>
        <p className="font-mono text-xs text-muted">
          {experience.period} · {experience.location}
        </p>
      </div>
      <p className="mt-2 text-muted">{experience.summary}</p>

      <ol className="mt-10 space-y-12">
        {experience.areas.map((area) => (
          <li key={area.name}>
            <article className="grid gap-3 sm:grid-cols-[9rem_1fr] sm:gap-6">
              <p className="pt-1 font-mono text-xs uppercase tracking-wider text-muted">
                {area.area}
              </p>
              <div>
                <h4 className="font-semibold text-fg">
                  {area.name}
                  <span className="font-normal text-muted"> · {area.tagline}</span>
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {area.points.map((point) => (
                    <li
                      key={point}
                      className="relative pl-4 leading-relaxed text-muted before:absolute before:top-[0.7em] before:left-0 before:h-1 before:w-1 before:rounded-full before:bg-accent"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="mt-4">
                  <TagList tags={area.tags} />
                </div>
              </div>
            </article>
          </li>
        ))}
      </ol>

      <div className="mt-14 grid gap-3 border-t border-rule pt-8 sm:grid-cols-[9rem_1fr] sm:gap-6">
        <p className="pt-1 font-mono text-xs uppercase tracking-wider text-muted">
          Education
        </p>
        <div>
          <h4 className="font-semibold text-fg">{education.degree}</h4>
          <p className="text-muted">
            {education.school} · {education.period}
          </p>
        </div>
      </div>
    </Section>
  );
}

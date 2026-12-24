import { education, experience } from "@/data/content";
import { Pipeline } from "./Pipeline";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="border-t border-rule">
      <div className="wrap py-20 lg:py-28">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-x-16 gap-y-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.75fr)]">
          <h2 id="experience-title" className="display text-[clamp(1.875rem,3vw,2.5rem)]">
            Experience
          </h2>
          <div>
            <p className="text-[1.1875rem] leading-normal">{experience.summary}</p>
            <p className="mt-4 text-muted">
              <span className="font-medium text-fg">
                {experience.title}, <span className="whitespace-nowrap">{experience.company}</span>
              </span>
              , {experience.period}, {experience.location}
            </p>
          </div>
        </div>

        {experience.areas.map((area) => (
          <article key={area.id} id={area.id} className="mt-14 border-t border-rule pt-10 lg:mt-16 lg:pt-12">
            <div className="grid grid-cols-[minmax(0,1fr)] gap-x-16 gap-y-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.75fr)]">
              <div>
                <h3 className="display text-[1.75rem]">{area.name}</h3>
                <p className="mt-1 text-muted">{area.tagline}</p>
                <ul aria-label="Built with" className="mt-5 hidden space-y-1 text-[0.9375rem] text-muted lg:block">
                  {area.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-[1.125rem]">{area.lead}</p>
                <ul className="mt-5 space-y-3.5 text-muted">
                  {area.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <p className="mt-5 text-[0.9375rem] text-muted lg:hidden">{area.tags.join(", ")}</p>
              </div>
            </div>
            {area.parts ? (
              <div className="mt-9">
                <Pipeline parts={area.parts} label={`${area.name}: how a request moves through it`} />
              </div>
            ) : null}
          </article>
        ))}

        <p className="mt-14 border-t border-rule pt-6 text-muted">
          <span className="font-medium text-fg">{education.degree}</span>, {education.school}, <span className="whitespace-nowrap">{education.period}</span>
        </p>
      </div>
    </section>
  );
}

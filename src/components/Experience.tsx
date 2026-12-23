import { education, experience } from "@/data/content";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="border-t border-rule">
      <div className="mx-auto max-w-[78rem] px-5 py-20 sm:px-8 lg:py-28">
        <div className="grid gap-x-16 gap-y-5 lg:grid-cols-2 lg:items-end">
          <div>
            <h2 id="experience-title" className="display text-4xl sm:text-5xl">
              Experience
            </h2>
            <p className="mt-5 text-[1.125rem] font-medium">
              {experience.title}
            </p>
            <p className="text-muted">
              {experience.period}, {experience.location}
            </p>
          </div>
          <p className="max-w-[36rem] text-[1.125rem]">{experience.summary}</p>
        </div>

        {/* The two AI systems lead as cards; the work they grew out of follows without one. */}
        <ol className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
          {experience.areas.map((area, i) => (
            <li key={area.id} id={area.id} className={i < 2 ? "card p-6 sm:p-8" : "pt-8 sm:px-8"}>
              <article>
                <h3 className={`display ${i < 2 ? "text-3xl" : "text-2xl"}`}>{area.name}</h3>
                <p className="mt-1.5 text-muted">{area.tagline}</p>
                <p className={`mt-5 ${i < 2 ? "text-[1.0625rem]" : ""}`}>{area.lead}</p>
                <ul className="mt-4 space-y-3 text-muted">
                  {area.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <ul aria-label="Built with" className="mt-6 flex flex-wrap gap-2 text-[0.875rem]">
                  {area.tags.map((tag) => (
                    <li key={tag} className="rounded-full border border-rule px-3 py-1">
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>

        <p className="mt-14 border-t border-rule pt-6 text-muted">
          <span className="font-medium text-fg">{education.degree}</span>, {education.school}, <span className="whitespace-nowrap">{education.period}</span>
        </p>
      </div>
    </section>
  );
}

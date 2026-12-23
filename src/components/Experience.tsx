import { education, experience, traces } from "@/data/content";
import { Flow } from "./Flow";

export function Experience() {
  const [systems, rest] = [experience.areas.slice(0, 2), experience.areas.slice(2)];
  return (
    <section id="experience" aria-labelledby="experience-title" className="zone zone-ink panel">
      <div className="wrap pt-20 pb-32 lg:pt-28 lg:pb-40">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-x-14 gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.1fr)]">
          <div>
            <h2 id="experience-title" className="display text-3xl">
              Experience
            </h2>
            <p className="mt-3 font-semibold">{experience.title}</p>
            <p className="text-muted">
              {experience.period}, {experience.location}
            </p>
          </div>
          <p className="display text-[clamp(1.5rem,2.9vw,2.75rem)] leading-[1.18]!">{experience.summary}</p>
        </div>

        {systems.map((area) => {
          const trace = traces.find((t) => t.name === area.name);
          return (
            <article key={area.id} id={area.id} className="mt-24 lg:mt-36">
              <h3 className="giant drift-in text-[19vw] sm:text-[min(15vw,17rem)]">{area.name}</h3>
              <p className="mt-8 text-[1.25rem] text-muted lg:mt-10 lg:text-[1.5rem]">{area.tagline}</p>
              {trace ? (
                <div className="mt-10 rounded-[1.75rem] bg-surface p-5 sm:p-8 lg:p-10">
                  <p className="text-muted">Example request, simplified</p>
                  <p className="display mt-1 text-[clamp(1.375rem,2.9vw,2.5rem)]">&ldquo;{trace.input}&rdquo;</p>
                  <Flow steps={trace.steps} className="mt-8" />
                </div>
              ) : null}
              <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-x-14 gap-y-6 lg:grid-cols-2">
                <div>
                  <p className="max-w-[40rem] text-[1.25rem] leading-normal font-medium">{area.lead}</p>
                  <p className="mt-6 max-w-[40rem] font-semibold text-signal">{area.tags.join(", ")}</p>
                </div>
                <ul className="max-w-[42rem] space-y-4 text-[1.0625rem] text-muted">
                  {area.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}

        <div className="mt-24 grid grid-cols-[minmax(0,1fr)] gap-x-14 gap-y-14 border-t-2 border-rule pt-12 lg:mt-36 lg:grid-cols-2">
          {rest.map((area) => (
            <article key={area.id} id={area.id}>
              <h3 className="giant text-[clamp(2.5rem,5.2vw,5rem)] leading-[0.95]!">{area.name}</h3>
              <p className="mt-3 text-[1.125rem] text-muted">{area.tagline}</p>
              <p className="mt-6 max-w-[40rem] text-[1.125rem] font-medium">{area.lead}</p>
              {area.points.map((point) => (
                <p key={point} className="mt-3 max-w-[40rem] text-muted">
                  {point}
                </p>
              ))}
              <p className="mt-5 max-w-[40rem] font-semibold text-signal">{area.tags.join(", ")}</p>
            </article>
          ))}
        </div>
        <p className="mt-16 text-[1.125rem] text-muted">
          <span className="font-semibold text-fg">{education.degree}</span>, {education.school}, <span className="whitespace-nowrap">{education.period}</span>
        </p>
      </div>
    </section>
  );
}

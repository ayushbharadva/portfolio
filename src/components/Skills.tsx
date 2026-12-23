import Link from "next/link";
import { skills } from "@/data/content";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="border-t border-rule">
      <div className="mx-auto max-w-[78rem] px-5 py-20 sm:px-8 lg:py-28">
        <h2 id="skills-title" className="display text-4xl sm:text-5xl">
          Skills
        </h2>
        <dl className="mt-10 border-t border-rule">
          {skills.map((skill) => (
            <div key={skill.group} className="grid gap-x-16 gap-y-1 border-b border-rule py-5 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)_minmax(0,16rem)] lg:items-baseline">
              <dt className="text-[1.125rem] font-semibold">{skill.group}</dt>
              <dd className="max-w-[58ch]">{skill.items.join(", ")}</dd>
              <dd className="text-[0.9375rem] text-muted">
                See it in{" "}
                {skill.usedIn.map((use, i) => (
                  <span key={use.label}>
                    {i ? " and " : ""}
                    <Link href={use.href} className="link">
                      {use.label}
                    </Link>
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

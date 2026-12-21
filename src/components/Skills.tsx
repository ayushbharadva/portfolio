import { skills } from "@/data/content";
import { Section } from "./Section";

export function Skills() {
  return (
    <Section id="skills" label="Skills">
      <dl className="divide-y divide-rule border-y border-rule">
        {skills.map((group) => (
          <div
            key={group.group}
            className="grid gap-1 py-4 sm:grid-cols-[13rem_1fr] sm:gap-6"
          >
            <dt className="font-medium text-fg">{group.group}</dt>
            <dd className="leading-relaxed text-muted">
              {group.items.join(", ")}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

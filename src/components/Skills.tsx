import Link from "next/link";
import { skills } from "@/data/content";

const systems = [...new Map(skills.flatMap((s) => s.usedIn).map((use) => [use.label, use])).values()];

/** Skills down the side, systems across the top, and a mark where one was used in the other. */
export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="border-t border-rule">
      <div className="wrap py-20 lg:py-28">
        <h2 id="skills-title" className="display text-[clamp(1.875rem,3vw,2.5rem)]">
          Skills, and where I used them
        </h2>
        <table className="mt-10 w-full border-collapse text-left">
          <thead className="hidden text-[0.875rem] lg:table-header-group">
            <tr className="border-b border-rule">
              <td />
              {systems.map((system) => (
                <th key={system.label} scope="col" className="w-[7.2rem] px-1 pb-4 text-center align-bottom font-medium">
                  <Link href={system.href} className="link">
                    {system.label}
                  </Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {skills.map((skill) => (
              <tr key={skill.group} className="border-b border-rule transition-colors hover:bg-inset">
                <th scope="row" className="py-4 pr-6 font-normal">
                  <span className="block text-[1.0625rem] font-medium">{skill.group}</span>
                  <span className="mt-0.5 block text-muted">{skill.items.join(", ")}</span>
                  <span className="mt-1.5 block text-[0.9375rem] text-signal lg:hidden">Used in {skill.usedIn.map((use) => use.label).join(" and ")}</span>
                </th>
                {systems.map((system) => {
                  const used = skill.usedIn.some((use) => use.label === system.label);
                  return (
                    <td key={system.label} className="hidden text-center lg:table-cell">
                      <span aria-hidden className={`inline-block rounded-full ${used ? "h-3 w-3 bg-signal" : "h-1 w-1 bg-rule"}`} />
                      <span className="sr-only">{used ? "Used" : "Not used"}</span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

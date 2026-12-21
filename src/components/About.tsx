import { profile } from "@/data/content";
import { Section } from "./Section";

export function About() {
  return (
    <Section id="about" label="About">
      <p className="text-[1.0625rem] leading-relaxed text-muted">
        {profile.about}
      </p>
    </Section>
  );
}

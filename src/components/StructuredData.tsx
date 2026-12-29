import { education, experience, profile, type Project } from "@/data/content";

// schema.org Person data so search engines can tie the name to these profiles.
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.headline,
  description: `${profile.statement}`,
  url: profile.siteUrl,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Ahmedabad", addressCountry: "IN" },
  // The role keeps the real job title, which differs from the headline above.
  worksFor: { "@type": "EmployeeRole", roleName: experience.title, startDate: "2023-08", worksFor: { "@type": "Organization", name: experience.company } },
  alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
  sameAs: [profile.links.github, profile.links.linkedin, profile.links.x],
  knowsAbout: [
    "AI engineering",
    "LLM applications",
    "Function calling",
    "Agentic AI",
    "LangGraph",
    "Retrieval-augmented generation",
    "Python",
    "FastAPI",
    "PostgreSQL",
  ],
};

/** Describes a project page as open-source code by this person. */
export const projectData = (project: Project) => ({
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  name: project.name,
  description: project.line,
  url: `${profile.siteUrl}/work/${project.slug}`,
  codeRepository: project.repo,
  keywords: project.stack.join(", "),
  author: { "@type": "Person", name: profile.name, url: profile.siteUrl },
});

export function StructuredData({ data = person }: { data?: object }) {
  return (
    <script
      type="application/ld+json"
      // Escaping "<" keeps the JSON from closing the script tag early.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

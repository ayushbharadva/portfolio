import { education, experience, profile } from "@/data/content";

// schema.org Person data so search engines can tie the name to these profiles.
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.headline,
  description: profile.intro,
  url: profile.siteUrl,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Ahmedabad", addressCountry: "IN" },
  worksFor: { "@type": "Organization", name: experience.company },
  alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
  sameAs: [profile.links.github, profile.links.linkedin],
  knowsAbout: [
    "Applied AI",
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

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      // Escaping "<" keeps the JSON from closing the script tag early.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(person).replace(/</g, "\\u003c"),
      }}
    />
  );
}

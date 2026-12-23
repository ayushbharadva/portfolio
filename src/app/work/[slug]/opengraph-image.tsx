import { shareImage } from "@/app/brand";
import { shareColors } from "@/components/figures/plates";
import { projects } from "@/data/content";

export const alt = "A project by Ayush Bharadva";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export default async function OpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug)!;
  return shareImage(project.name, project.kind, project.line, shareColors[slug]);
}

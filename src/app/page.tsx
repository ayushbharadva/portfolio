import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Opening } from "@/components/Opening";
import { Skills } from "@/components/Skills";
import { StructuredData } from "@/components/StructuredData";
import { Work } from "@/components/Work";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <StructuredData />
      <Opening />
      <Experience />
      <Work />
      <Skills />
      <Contact />
    </>
  );
}

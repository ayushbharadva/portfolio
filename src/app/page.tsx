import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { MotionProvider } from "@/components/Motion";
import { Projects } from "@/components/Projects";
import { Sidebar } from "@/components/Sidebar";
import { Skills } from "@/components/Skills";
import { StructuredData } from "@/components/StructuredData";

export default function Home() {
  return (
    <MotionProvider>
      <StructuredData />
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <div className="mx-auto min-h-screen max-w-6xl px-6 sm:px-10 lg:flex lg:gap-16 lg:px-12">
        <Sidebar />
        <main className="lg:w-[56%] lg:py-24">
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Contact />
        </main>
      </div>
    </MotionProvider>
  );
}

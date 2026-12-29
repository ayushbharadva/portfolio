import Image, { type StaticImageData } from "next/image";
import evidenceShot from "@/images/patchpilot-evidence.webp";
import changesShot from "@/images/pwork-changes.webp";

/** A screen from a project, shown on its page. */
function Shot({ src, alt, children }: { src: StaticImageData; alt: string; children: React.ReactNode }) {
  return (
    <figure className="mt-14 lg:mt-20">
      <div className="overflow-x-auto rounded-[1.25rem] border border-rule" tabIndex={0} role="group" aria-label="Screenshot">
        <Image src={src} alt={alt} sizes="(min-width: 1024px) 94vw, 46rem" className="h-auto w-full max-sm:w-[46rem] max-sm:max-w-none" />
      </div>
      <figcaption className="mt-3 text-[0.9375rem] text-muted">{children}</figcaption>
    </figure>
  );
}

export const PatchPilotShot = () => (
  <Shot src={evidenceShot} alt="PatchPilot recommends adding an idempotency guard, and lists two incidents and a release note as its evidence">
    An example from PatchPilot&apos;s own site: a recommended fix, with the incidents and release note behind it.
  </Shot>
);

export const PworkShot = () => (
  <Shot src={changesShot} alt="pwork shows a premium of ₹7,800 last year and ₹9,200 this year, a discount that went from 20% to 0%, and the letter beside them">
    A real run with the made-up sample papers. Each number links to the page it came from.
  </Shot>
);

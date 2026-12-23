import Image from "next/image";
import evidenceShot from "@/images/patchpilot-evidence.webp";

/** A screen from PatchPilot, shown on its project page. */
export function Shots() {
  return (
    <figure className="mt-14 lg:mt-20">
      <div className="overflow-x-auto rounded-[1.25rem] border border-rule" tabIndex={0} role="group" aria-label="Screenshot">
        <Image
          src={evidenceShot}
          alt="PatchPilot recommends adding an idempotency guard, and lists two incidents and a release note as its evidence"
          sizes="(min-width: 1024px) 94vw, 46rem"
          className="h-auto w-full max-sm:w-[46rem] max-sm:max-w-none"
        />
      </div>
      <figcaption className="mt-3 text-[0.9375rem] text-muted">An example from PatchPilot&apos;s own site: a recommended fix, with the incidents and release note behind it.</figcaption>
    </figure>
  );
}

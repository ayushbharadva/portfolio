import Image, { type StaticImageData } from "next/image";
import learnShot from "@/images/chesspal-learn.webp";
import wrongShot from "@/images/chesspal-wrong-move.webp";
import evidenceShot from "@/images/patchpilot-evidence.webp";

type Shot = { src: StaticImageData; alt: string };

/** Screens from the real products, shown on their project pages. */
const shots: Record<string, { images: Shot[]; caption: string; phones?: boolean }> = {
  patchpilot: {
    images: [{ src: evidenceShot, alt: "PatchPilot recommends adding an idempotency guard, and lists two incidents and a release note as its evidence" }],
    caption: "An example from PatchPilot's own site: a recommended fix, with the incidents and release note behind it.",
  },
  chesspal: {
    phones: true,
    images: [
      { src: wrongShot, alt: "ChessPal after a wrong move: the board shows the opponent's reply and one line explains it" },
      { src: learnShot, alt: "ChessPal's Learn tab, with the first lesson ready to start" },
    ],
    caption: "Screens from the app: the answer to a wrong move, and the lesson list.",
  },
};

export function Shots({ slug, zone }: { slug: string; zone: string }) {
  const set = shots[slug];
  if (!set) return null;
  return (
    <figure className="mt-14 lg:mt-20">
      <div className={set.phones ? `zone ${zone} flex justify-center gap-[6%] rounded-[1.75rem] px-6 py-10 lg:py-16` : "overflow-x-auto rounded-[1.75rem]"} {...(set.phones ? {} : { tabIndex: 0, role: "group", "aria-label": "Screenshot" })}>
        {set.images.map((shot) => (
          <Image
            key={shot.alt}
            src={shot.src}
            alt={shot.alt}
            sizes={set.phones ? "(min-width: 640px) 18rem, 40vw" : "(min-width: 1024px) 94vw, 46rem"}
            className={set.phones ? "h-auto w-[44%] max-w-72 rounded-[1.4rem] border-[6px] border-[#1d0a1f]" : "h-auto w-full max-sm:w-[46rem] max-sm:max-w-none"}
          />
        ))}
      </div>
      <figcaption className="mt-3 text-[0.9375rem] text-muted">{set.caption}</figcaption>
    </figure>
  );
}

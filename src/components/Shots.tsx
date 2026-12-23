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

export function Shots({ slug }: { slug: string }) {
  const set = shots[slug];
  if (!set) return null;
  return (
    <figure>
      <div className={set.phones ? "flex justify-center gap-[6%] rounded-2xl border border-rule bg-inset px-6 py-8" : "overflow-x-auto rounded-2xl border border-rule"} {...(set.phones ? {} : { tabIndex: 0, role: "group", "aria-label": "Screenshot" })}>
        {set.images.map((shot) => (
          <Image
            key={shot.alt}
            src={shot.src}
            alt={shot.alt}
            sizes={set.phones ? "(min-width: 640px) 15rem, 40vw" : "(min-width: 1024px) 48rem, 46rem"}
            className={set.phones ? "h-auto w-[44%] max-w-60 rounded-[1.2rem] border-[5px] border-[#12151d]" : "h-auto w-full max-sm:w-[46rem] max-sm:max-w-none"}
          />
        ))}
      </div>
      <figcaption className="mt-3 text-[0.9375rem] text-muted">{set.caption}</figcaption>
    </figure>
  );
}

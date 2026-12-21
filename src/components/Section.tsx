import { Reveal } from "./Motion";

/** A right-column section. Its label sticks to the top on small screens, where there is no sidebar nav. */
export function Section({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="mb-24 scroll-mt-16 lg:mb-32 lg:scroll-mt-24"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-6 bg-bg/85 px-6 py-4 backdrop-blur sm:-mx-10 sm:px-10 lg:static lg:mx-0 lg:mb-8 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
        <h2
          id={`${id}-heading`}
          className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent"
        >
          {label}
        </h2>
      </div>
      <Reveal>{children}</Reveal>
    </section>
  );
}

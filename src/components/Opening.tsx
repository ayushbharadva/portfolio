import { profile } from "@/data/content";
import { Command } from "./Command";
import { ArrowOut } from "./Icons";
import { Torch } from "./Torch";

/** Name and role across the whole screen, then a command line that works on the page itself. */
export function Opening() {
  return (
    <section aria-labelledby="name" className="zone zone-hot relative overflow-clip">
      <Torch />
      <div className="wrap relative pt-28 pb-24 sm:pt-28 lg:pb-28">
        <h1 id="name" className="giant text-[15.2vw] sm:text-[min(9.5vw,10.6rem)]">
          <span className="block max-sm:[word-spacing:100vw]">{profile.name}</span>{" "}
          <span className="mt-[0.06em] block text-white sm:text-right print:text-[#1d0a1f]">{profile.headline}</span>
        </h1>
        <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-x-14 gap-y-10 lg:mt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.1fr)]">
          <div>
            <p className="text-[1.25rem] leading-snug font-medium lg:text-[1.375rem]">{profile.statement}</p>
            <p className="mt-4 text-muted">
              {profile.background} {profile.location}.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a className="btn btn-solid" href="#contact">
                Contact me
              </a>
              <a className="btn btn-line" href={profile.resume}>
                Resume (PDF)
              </a>
            </div>
            <p className="mt-6 flex gap-6 font-semibold">
              <a className="link inline-flex items-center gap-1" href={profile.links.github}>
                GitHub <ArrowOut />
              </a>
              <a className="link inline-flex items-center gap-1" href={profile.links.linkedin}>
                LinkedIn <ArrowOut />
              </a>
            </p>
          </div>
          <Command />
        </div>
      </div>
    </section>
  );
}

import { profile } from "@/data/content";
import { Command } from "./Command";
import { GitHubIcon, LinkedInIcon, XIcon } from "./Icons";

/** Who I am in one sentence, then a small assistant that works on this page. */
export function Opening() {
  return (
    <section aria-labelledby="name">
      <div className="wrap pt-12 pb-20 sm:pt-16 lg:pt-20 lg:pb-28">
        <div className="grid grid-cols-[minmax(0,1fr)] items-end gap-x-16 gap-y-7 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]">
          <div>
            <h1 id="name" className="display text-[clamp(2.375rem,5.2vw,4.25rem)] leading-[1.06]!">
              {profile.name}
              <span className="block text-signal">{profile.headline}</span>
            </h1>
            <p className="mt-6 max-w-[40rem] text-[1.1875rem] leading-normal sm:text-[1.375rem]">{profile.statement}</p>
          </div>
          <div>
            <p className="text-muted">
              {profile.background} {profile.location}.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a className="btn btn-solid" href="#contact">
                Contact me
              </a>
              <a className="btn btn-line" href={profile.resume}>
                Resume (PDF)
              </a>
              <span className="flex">
                <a href={profile.links.github} aria-label="GitHub" className="grid h-11 w-9 place-items-center rounded-lg text-muted transition-colors hover:text-fg">
                  <GitHubIcon />
                </a>
                <a href={profile.links.linkedin} aria-label="LinkedIn" className="grid h-11 w-9 place-items-center rounded-lg text-muted transition-colors hover:text-fg">
                  <LinkedInIcon />
                </a>
                <a href={profile.links.x} aria-label="X" className="grid h-11 w-9 place-items-center rounded-lg text-muted transition-colors hover:text-fg">
                  <XIcon />
                </a>
              </span>
            </div>
          </div>
        </div>
        <Command />
      </div>
    </section>
  );
}

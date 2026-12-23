import { profile } from "@/data/content";
import { GitHubIcon, LinkedInIcon } from "./Icons";
import { Trace } from "./Trace";

/** Who I am on the left, one of my AI systems at work on the right. */
export function Opening() {
  return (
    <section aria-labelledby="name">
      <div className="mx-auto grid max-w-[78rem] grid-cols-[minmax(0,1fr)] gap-x-14 gap-y-12 px-5 pt-12 pb-20 sm:px-8 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] xl:grid-cols-[minmax(0,1fr)_minmax(0,34rem)] lg:items-center lg:py-14">
        <div>
          <h1 id="name" className="display text-[clamp(2.75rem,4.8vw,4.5rem)] leading-[1.02]!">
            {profile.name}
            <span className="block text-signal">{profile.headline}</span>
          </h1>
          <p className="mt-7 max-w-[34rem] text-[1.1875rem] leading-normal sm:text-[1.3125rem]">{profile.statement}</p>
          <p className="mt-4 max-w-[34rem] text-muted">
            {profile.background} {profile.location}.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a className="btn btn-solid" href="#contact">
              Contact me
            </a>
            <a className="btn btn-line" href={profile.resume}>
              Resume (PDF)
            </a>
            <span className="-ml-3 flex sm:ml-0">
              <a href={profile.links.github} aria-label="GitHub" className="grid h-11 w-11 place-items-center rounded-full text-muted transition-colors hover:text-fg">
                <GitHubIcon />
              </a>
              <a href={profile.links.linkedin} aria-label="LinkedIn" className="grid h-11 w-11 place-items-center rounded-full text-muted transition-colors hover:text-fg">
                <LinkedInIcon />
              </a>
            </span>
          </div>
        </div>
        <Trace />
      </div>
    </section>
  );
}

import { profile } from "@/data/content";
import { CopyEmail } from "./CopyEmail";
import { ArrowOut } from "./Icons";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="wrap pb-16 lg:pb-24">
      <div className="haze px-6 py-14 sm:px-12 lg:px-16 lg:py-24">
        <h2 id="contact-title" className="display text-[clamp(1.875rem,3.4vw,2.75rem)]">
          Contact
        </h2>
        <p className="mt-4 max-w-[36rem] text-[1.1875rem] leading-normal">{profile.contactLine}</p>
        <p className="mt-9">
          <a href={`mailto:${profile.email}`} className="link display text-[clamp(1rem,4.6vw,2rem)]">
            {profile.email}
          </a>
        </p>
        <div className="mt-9 flex flex-wrap gap-2.5">
          <CopyEmail email={profile.email} />
          <a className="btn btn-line" href={profile.links.linkedin}>
            LinkedIn <ArrowOut />
          </a>
          <a className="btn btn-line" href={profile.links.github}>
            GitHub <ArrowOut />
          </a>
          <a className="btn btn-line" href={profile.links.x}>
            X <ArrowOut />
          </a>
          <a className="btn btn-line" href={profile.resume}>
            Resume (PDF)
          </a>
        </div>
      </div>
    </section>
  );
}

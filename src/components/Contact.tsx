import { profile } from "@/data/content";
import { CopyEmail } from "./CopyEmail";
import { ArrowOut } from "./Icons";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-[78rem] px-5 pb-20 sm:px-8 lg:pb-28">
      <div className="plate on-plate px-6 py-12 text-white sm:px-12 sm:py-16 lg:px-16 lg:py-20">
        <h2 id="contact-title" className="display text-4xl sm:text-5xl">
          Contact
        </h2>
        <p className="mt-4 max-w-[46ch] text-[1.125rem]">{profile.contactLine}</p>
        <p className="mt-10">
          <a href={`mailto:${profile.email}`} className="link display text-[clamp(1.2rem,4.4vw,2.75rem)]">
            {profile.email}
          </a>
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <CopyEmail email={profile.email} />
          <a className="btn btn-line" href={profile.links.linkedin}>
            LinkedIn <ArrowOut />
          </a>
          <a className="btn btn-line" href={profile.links.github}>
            GitHub <ArrowOut />
          </a>
          <a className="btn btn-line" href={profile.resume}>
            Resume (PDF)
          </a>
        </div>
      </div>
    </section>
  );
}

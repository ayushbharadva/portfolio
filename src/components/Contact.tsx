import { profile } from "@/data/content";
import { CopyEmail } from "./CopyEmail";
import { ArrowOut } from "./Icons";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="zone zone-blaze panel">
      <div className="wrap pt-20 pb-20 lg:pt-28 lg:pb-28">
        <h2 id="contact-title" className="display text-3xl">
          Contact
        </h2>
        <p className="mt-4 max-w-[34ch] text-[clamp(1.375rem,2.4vw,2.125rem)] leading-snug font-medium">{profile.contactLine}</p>
        <p className="mt-14">
          <a href={`mailto:${profile.email}`} className="giant block text-[7vw] leading-[1.1]! sm:text-[4.85vw] decoration-[0.06em] underline-offset-[0.14em] hover:underline min-[104rem]:text-[5rem]">
            {profile.email.split("@")[0]}
            <wbr />@{profile.email.split("@")[1]}
          </a>
        </p>
        <div className="mt-12 flex flex-wrap gap-3">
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

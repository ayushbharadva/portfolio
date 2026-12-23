import { profile } from "@/data/content";

export function Footer() {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex max-w-[78rem] flex-wrap justify-between gap-x-8 gap-y-2 px-5 py-8 text-[0.9375rem] text-muted sm:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name}, {profile.location}
        </p>
        <p>
          <a className="link" href={profile.repo}>
            Read the code for this site
          </a>
        </p>
      </div>
    </footer>
  );
}

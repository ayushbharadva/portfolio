import { profile } from "@/data/content";

export function Footer() {
  return (
    <footer className="zone zone-ink">
      <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-2 py-8 text-muted">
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

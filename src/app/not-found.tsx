import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[78rem] px-5 py-24 sm:px-8 lg:py-36">
      <h1 className="display text-[clamp(2.75rem,9vw,5.5rem)]">Page not found</h1>
      <p className="mt-5 max-w-[46ch] text-[1.375rem] leading-snug text-muted">There is no page at this address. It may have moved.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-solid">
          Go to the front page
        </Link>
        <Link href="/#work" className="btn btn-line">
          See the projects
        </Link>
      </div>
    </div>
  );
}

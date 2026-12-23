import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="zone zone-hot">
      <div className="wrap flex min-h-[80svh] flex-col justify-center pt-28 pb-20">
        <h1 className="giant text-[15vw] sm:text-[min(12vw,13rem)]">Nothing here</h1>
        <p className="mt-8 max-w-[46ch] text-[1.375rem] leading-snug font-medium">There is no page at this address. It may have moved.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-solid">
            Go to the front page
          </Link>
          <Link href="/#work" className="btn btn-line">
            See the projects
          </Link>
        </div>
      </div>
    </div>
  );
}

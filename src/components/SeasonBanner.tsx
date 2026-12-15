"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Off-season notice (wording approved by Luca, Dec 15, 2026).
export default function SeasonBanner() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  return (
    <div className="bg-accent/15 border-b border-accent/40 text-center px-4 py-2.5">
      <p className="text-xs sm:text-sm text-zinc-200">
        Regular detailing reopens May 1, 2027.{" "}
        <Link href="/book" className="font-semibold text-white underline underline-offset-2 hover:text-accent-light">
          Send a request now to get on the list.
        </Link>
      </p>
    </div>
  );
}

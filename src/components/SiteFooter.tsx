"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const serviceLinks = [
  { href: "/services/interior-detail", label: "Interior Detail" },
  { href: "/services/exterior-detail", label: "Exterior Detail" },
  { href: "/services/full-detail", label: "Full Detail" },
  { href: "/services/paint-enhancement", label: "Paint Enhancement" },
  { href: "/services/paint-correction", label: "Paint Correction" },
  { href: "/services/ceramic-coating", label: "Ceramic Coating" },
];

const siteLinks = [
  { href: "/services", label: "All Services & Prices" },
  { href: "/locations", label: "Service Area" },
  { href: "/about", label: "About" },
  { href: "/book", label: "Book a Detail" },
];

// Sitewide footer: plain links to every service page and the service area page.
export default function SiteFooter() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800 px-6 py-12">
      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 text-sm">
        <div>
          <p className="text-white font-semibold mb-3">CMT Detailing</p>
          <p className="text-zinc-400 leading-relaxed">
            Mobile car detailing in Taunton, MA and nearby towns.
          </p>
        </div>
        <nav aria-label="Services">
          <p className="text-white font-semibold mb-3">Services</p>
          <ul className="flex flex-col gap-2">
            {serviceLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-zinc-300 hover:text-white transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Site">
          <p className="text-white font-semibold mb-3">More</p>
          <ul className="flex flex-col gap-2">
            {siteLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-zinc-300 hover:text-white transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}

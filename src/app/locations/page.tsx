import Link from "next/link";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/locations" },
  title: "Service Area: Mobile Detailing Near Taunton, MA | CMT Detailing",
  description:
    "CMT Detailing brings mobile car detailing to Taunton, Raynham, Bridgewater, Middleborough, Lakeville, Norton, Easton, Dighton and Berkley, MA. Exterior from $100, interior from $150.",
  openGraph: {
    type: "website",
    siteName: "CMT Detailing",
    title: "Service Area: Mobile Detailing Near Taunton, MA | CMT Detailing",
    url: `${SITE_URL}/locations`,
    images: [{ url: "/images/hero-mustang.jpg", alt: "CMT Detailing — professionally detailed Mustang" }],
  },
};

const towns = [
  { name: "Raynham", href: "/locations/raynham" },
  { name: "Bridgewater", href: "/locations/bridgewater" },
  { name: "Middleborough", href: "/locations/middleborough" },
  { name: "Lakeville", href: "/locations/lakeville" },
  { name: "Norton", href: "/locations/norton" },
  { name: "Easton", href: "/locations/easton" },
  { name: "Dighton", href: "/locations/dighton" },
  { name: "Berkley", href: "/locations/berkley" },
];

const prices = [
  { name: "Exterior Detail", price: "From $100", href: "/services/exterior-detail" },
  { name: "Interior Detail", price: "From $150", href: "/services/interior-detail" },
  { name: "Full Detail", price: "From $250", href: "/services/full-detail" },
  { name: "Paint Enhancement", price: "From $500", href: "/services/paint-enhancement" },
  { name: "Paint Correction", price: "From $800", href: "/services/paint-correction" },
  { name: "Ceramic Coating", price: "From $1,000", href: "/services/ceramic-coating" },
];

export default function LocationsPage() {
  return (
    <div className="bg-zinc-950 min-h-screen">
      <section className="pt-24 pb-16 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <p className="text-zinc-600 text-xs font-semibold uppercase tracking-[0.25em] mb-4">CMT Detailing · Service Area</p>
          <h1 className="font-display text-4xl md:text-5xl font-extrabold text-white leading-tight mb-4">
            Mobile Detailing in Taunton and Nearby Towns
          </h1>
          <p className="text-zinc-400 text-sm md:text-base leading-relaxed max-w-xl mx-auto mb-10">
            CMT Detailing is based in Taunton, MA and brings professional mobile detailing to your home or workplace in the
            towns below. We bring our own water and power, so no hookups or shop visit are needed.
          </p>
          <Link
            href="/book"
            className="inline-block bg-accent hover:bg-accent-hover text-white font-semibold px-9 py-3 rounded-lg shadow-md text-sm"
          >
            Book Your Detail
          </Link>
        </div>
      </section>

      <section className="bg-zinc-900 py-16 px-6 border-t border-zinc-800">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-white text-center mb-10">Towns we serve</h2>
          <ul className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <li>
              <Link href="/" className="block bg-zinc-800/60 border border-zinc-700 hover:border-accent/70 rounded-xl p-4 text-white font-semibold text-sm">
                Car detailing in Taunton
              </Link>
            </li>
            {towns.map((t) => (
              <li key={t.href}>
                <Link
                  href={t.href}
                  className="block bg-zinc-800/60 border border-zinc-700 hover:border-accent/70 rounded-xl p-4 text-white font-semibold text-sm"
                >
                  Car detailing in {t.name}
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-zinc-400 text-sm text-center mt-8">
            We also serve Attleboro, Mansfield, Fall River, Rehoboth, Freetown and Somerset, MA.
          </p>
        </div>
      </section>

      <section className="py-16 px-6 border-t border-zinc-800">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-white text-center mb-4">Starting prices</h2>
          <p className="text-zinc-400 text-base text-center mb-10">Same prices in every town we serve.</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {prices.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="flex justify-between gap-3 bg-zinc-800/60 border border-zinc-700 hover:border-accent/70 rounded-xl p-4">
                  <span className="text-white font-semibold text-sm">{p.name}</span>
                  <span className="text-accent-light text-sm">{p.price}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-zinc-500 text-sm text-center mt-8">
            <Link href="/services" className="underline underline-offset-2 hover:text-zinc-300">See every package and price</Link>
          </p>
        </div>
      </section>

      <section className="bg-zinc-900 py-16 px-6 border-t border-zinc-800">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-white text-center mb-10">How mobile service works</h2>
          <ol className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <li className="bg-zinc-800/60 border border-zinc-700 rounded-2xl p-6">
              <h3 className="text-white font-semibold mb-2">1. Send a request</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">Book online and we&apos;ll confirm the details with you directly.</p>
            </li>
            <li className="bg-zinc-800/60 border border-zinc-700 rounded-2xl p-6">
              <h3 className="text-white font-semibold mb-2">2. We come to you</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">Home, office or wherever your car is parked. No drop-off, no waiting room.</p>
            </li>
            <li className="bg-zinc-800/60 border border-zinc-700 rounded-2xl p-6">
              <h3 className="text-white font-semibold mb-2">3. Nothing needed from you</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">We bring our own water and power, so apartments, condos and workplaces all work.</p>
            </li>
          </ol>
        </div>
      </section>
    </div>
  );
}

import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import GalleryGrid from "@/components/GalleryGrid";

export const dynamic = "force-dynamic";

// ─── Service config ───────────────────────────────────────────────────────────

const SERVICE_CONFIG = {
  "interior-detail": {
    title: "Interior Detail",
    subtitle: "Every surface, spotless.",
    description:
      "Deep cleaning of every interior surface — vacuuming, steam cleaning, plastics, leather, glass, and odor elimination. We restore the inside of your vehicle to a level that makes every drive feel like a fresh start.",
    category: "interior",
    bookLabel: "Book Interior Detail",
  },
  "exterior-detail": {
    title: "Exterior Detail",
    subtitle: "Clean paint. Protected finish.",
    description:
      "A thorough exterior cleaning that goes beyond a standard wash — hand wash, clay bar decontamination, wheel and tire treatment, and a protective finish applied to make your paint look and last better.",
    category: "exterior",
    bookLabel: "Book Exterior Detail",
  },
  "full-detail": {
    title: "Full Detail",
    subtitle: "Interior and exterior, combined.",
    description:
      "The complete vehicle reset. Full interior cleaning combined with a detailed exterior treatment — the best option when your vehicle needs a thorough transformation inside and out.",
    category: "full-detail",
    bookLabel: "Book Full Detail",
  },
  "paint-enhancement": {
    title: "Paint Enhancement",
    subtitle: "Gloss. Depth. Clarity.",
    description:
      "A single-stage machine polishing process that removes light swirl marks and surface imperfections, dramatically improving your paint's gloss and depth. A noticeable upgrade from any standard detail.",
    category: "paint-enhancement",
    bookLabel: "Get a Quote",
  },
  "paint-correction": {
    title: "Paint Correction",
    subtitle: "Near-perfect paint, restored.",
    description:
      "A multi-stage machine polishing process that systematically removes scratches, swirl marks, water spots, and oxidation. The result is paint that reflects light the way it was designed to — deep, clear, and flawless.",
    category: "paint-correction",
    bookLabel: "Get a Quote",
  },
  "ceramic-coating": {
    title: "Ceramic Coating",
    subtitle: "Protection that lasts years.",
    description:
      "A professional-grade ceramic coating that bonds to your paint at the molecular level, creating a durable, hydrophobic layer that repels water, contaminants, and UV damage while adding a deep, lasting gloss.",
    category: "ceramic-coating",
    bookLabel: "Get a Quote",
  },
} as const;

type Slug = keyof typeof SERVICE_CONFIG;

// ─── Full page content (only facts already published on the site) ─────────────
// Ceramic Coating is the model page (Dec 15, 2026). Other services keep the
// short layout until their copy is approved.

type Tier = { name: string; price: string; includes: string[]; bestFor: string; badge?: string };
type Faq = { q: string; a: string };
type RichContent = {
  h1: string;
  metaDescription: string;
  intro: string[];
  tiers: Tier[];
  tiersHeading: string;
  addOns?: string;
  compare: { heading: string; body: string[] };
  faqHeading: string;
  faqs: Faq[];
  related: { label: string; href: string }[];
};

const RICH: Partial<Record<string, RichContent>> = {
  "ceramic-coating": {
    h1: "Ceramic Coating in Taunton, MA",
    metaDescription:
      "Ceramic coating in Taunton, MA from $1,000. 1-, 7- and 9-year packages with full prep, done in your driveway. See prices and send a request.",
    intro: [
      "A professional-grade ceramic coating bonds to your paint and creates a durable, hydrophobic layer that repels water, contaminants and UV damage while adding a deep, lasting gloss.",
      "CMT Detailing offers three coating packages, from 1-year entry protection to a 9-year coating for long-term ownership. Every package starts with full prep and decontamination, and the work is done at your home or workplace in Taunton and nearby towns.",
    ],
    tiersHeading: "Ceramic coating packages and prices",
    tiers: [
      {
        name: "1-Year Protection",
        price: "From $1,000",
        includes: ["Full prep & decontamination", "Light polish", "Hydrophobic protection", "Easier maintenance"],
        bestFor: "Short-term protection and maintenance.",
      },
      {
        name: "7-Year Coating",
        price: "$1,500–$1,800",
        includes: ["Full prep & decontamination", "Paint enhancement included", "Maximum gloss & depth", "Glass coating included"],
        bestFor: "Most customers wanting long-term protection and value.",
        badge: "Most Popular",
      },
      {
        name: "9-Year Coating",
        price: "From $2,000",
        includes: ["Full prep & decontamination", "Paint correction included", "Maximum durability", "Premium gloss & finish"],
        bestFor: "Maximum protection and long-term ownership.",
      },
    ],
    addOns: "Add-ons: glass coating $75–$150, wheel coating $150–$300.",
    compare: {
      heading: "Ceramic coating vs. paint enhancement and correction",
      body: [
        "Paint enhancement and paint correction improve how your paint looks. Enhancement is a single-stage machine polish that reduces light swirl marks (from $500). Correction is a multi-stage polish that reduces or removes scratches, swirl marks, water spots and oxidation ($800–$1,200+).",
        "A ceramic coating protects the finish once it's been prepped. That's why the 7-Year Coating includes paint enhancement and the 9-Year Coating includes paint correction: the paint is improved first, then protected.",
      ],
    },
    faqHeading: "Ceramic coating questions",
    faqs: [
      {
        q: "How much does ceramic coating cost in Taunton, MA?",
        a: "Packages are from $1,000 for 1-Year Protection, $1,500–$1,800 for the 7-Year Coating and from $2,000 for the 9-Year Coating. Send a request with your vehicle and we'll confirm the details with you directly.",
      },
      {
        q: "What's the difference between the 1-, 7- and 9-year packages?",
        a: "All three include full prep and decontamination. The 1-Year adds a light polish, the 7-Year adds paint enhancement and a glass coating, and the 9-Year adds paint correction for maximum durability.",
      },
      {
        q: "Do I need paint correction before a ceramic coating?",
        a: "You don't need to book it separately. Paint correction is included in the 9-Year Coating, the 7-Year includes paint enhancement, and the 1-Year includes a light polish. Not sure which one fits your car? Send a request and we'll confirm the details with you.",
      },
      {
        q: "Do you come to me?",
        a: "Yes. CMT Detailing is fully mobile. We work at your home or workplace and bring our own water and power, so no hookups or shop visit are needed.",
      },
      {
        q: "How do I keep a coated car looking its best?",
        a: "Our Bi-Weekly maintenance plan ($90–$130 per visit) is built to maintain coating performance. Monthly and Weekly plans are also available. An initial detail or coating is required before enrollment.",
      },
    ],
    related: [
      { label: "Paint enhancement in Taunton", href: "/services/paint-enhancement" },
      { label: "Paint correction in Taunton", href: "/services/paint-correction" },
      { label: "Full detail in Taunton", href: "/services/full-detail" },
      { label: "All services and prices", href: "/services" },
      { label: "Towns we serve", href: "/locations" },
    ],
  },
};


// ─── Metadata ─────────────────────────────────────────────────────────────────

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const config = SERVICE_CONFIG[params.slug as Slug];
  if (!config) return {};
  return {
    title: `${config.title} in Taunton, MA | CMT Detailing`,
    description: RICH[params.slug]?.metaDescription ?? config.description,
    alternates: { canonical: `/services/${params.slug}` },
  };
}

export function generateStaticParams() {
  return Object.keys(SERVICE_CONFIG).map((slug) => ({ slug }));
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function ServiceGalleryPage({
  params,
}: {
  params: { slug: string };
}) {
  const config = SERVICE_CONFIG[params.slug as Slug];
  if (!config) notFound();
  const rich = RICH[params.slug];

  const photos = await prisma.sitePhoto.findMany({
    where: { category: config.category },
    orderBy: [
      { isFeatured: "desc" },
      { displayOrder: "asc" },
      { createdAt: "desc" },
    ],
  });

  return (
    <div className="bg-zinc-950 min-h-screen">

      {/* ── Header ── */}
      <section className="pt-24 pb-20 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-zinc-600 hover:text-zinc-400 text-xs tracking-widest uppercase font-medium transition-colors mb-8"
          >
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            All Services
          </Link>

          <p className="text-zinc-600 text-xs font-semibold uppercase tracking-[0.25em] mb-4">
            {rich ? "CMT Detailing · Mobile Service" : "CMT Detailing · Gallery"}
          </p>

          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-4">
            {rich ? rich.h1 : config.title}
          </h1>

          <p className="text-zinc-500 text-base md:text-lg font-medium mb-6 tracking-wide">
            {config.subtitle}
          </p>

          {rich ? (
            <div className="mb-10">
              {rich.intro.map((para) => (
                <p key={para} className="text-zinc-400 text-sm md:text-base leading-relaxed max-w-xl mx-auto mb-5">
                  {para}
                </p>
              ))}
            </div>
          ) : (
            <p className="text-zinc-400 text-sm md:text-base leading-relaxed max-w-xl mx-auto mb-10">
              {config.description}
            </p>
          )}

          <Link
            href="/book"
            className="inline-block bg-accent hover:bg-accent-hover text-white font-semibold px-9 py-3 rounded-lg shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-200 text-sm"
          >
            {config.bookLabel}
          </Link>
        </div>
      </section>

      {rich && (
        <>
          {/* ── Packages ── */}
          <section className="bg-zinc-900 border-t border-zinc-800 py-16 px-6">
            <div className="max-w-5xl mx-auto">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white text-center mb-12">
                {rich.tiersHeading}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {rich.tiers.map((t) => (
                  <div
                    key={t.name}
                    className={`relative rounded-2xl p-7 ${
                      t.badge ? "bg-zinc-900/90 border-2 border-accent" : "bg-zinc-900/60 border border-zinc-700"
                    }`}
                  >
                    {t.badge && (
                      <span className="absolute top-5 right-5 bg-accent/15 border border-accent text-accent-light text-xs font-semibold px-3 py-1 rounded-full">
                        {t.badge}
                      </span>
                    )}
                    <h3 className={`font-display font-bold text-xl text-white mb-1 ${t.badge ? "pr-28" : ""}`}>{t.name}</h3>
                    <p className="text-accent-light font-semibold text-sm mb-5">{t.price}</p>
                    <ul className="flex flex-col gap-3 mb-4">
                      {t.includes.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-sm text-zinc-300">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent/50 shrink-0" />
                          {b}
                        </li>
                      ))}
                    </ul>
                    <p className="text-zinc-500 text-xs leading-relaxed">
                      <span className="font-semibold text-zinc-400">Best for: </span>
                      {t.bestFor}
                    </p>
                  </div>
                ))}
              </div>
              {rich.addOns && <p className="text-zinc-500 text-sm text-center mt-8">{rich.addOns}</p>}
            </div>
          </section>

          {/* ── Compare ── */}
          <section className="py-16 px-6 border-t border-zinc-800">
            <div className="max-w-3xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-6">{rich.compare.heading}</h2>
              {rich.compare.body.map((para) => (
                <p key={para} className="text-zinc-400 text-base leading-relaxed mb-4">
                  {para}
                </p>
              ))}
            </div>
          </section>

          {/* ── How mobile service works ── */}
          <section className="bg-zinc-900 py-16 px-6 border-t border-zinc-800">
            <div className="max-w-5xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white text-center mb-10">
                How mobile service works
              </h2>
              <ol className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <li className="bg-zinc-800/60 border border-zinc-700 rounded-2xl p-6">
                  <h3 className="text-white font-semibold mb-2">1. Send a request</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    Book online and we&apos;ll confirm the details with you directly.
                  </p>
                </li>
                <li className="bg-zinc-800/60 border border-zinc-700 rounded-2xl p-6">
                  <h3 className="text-white font-semibold mb-2">2. We come to you</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    Home, office or wherever your car is parked. No drop-off, no waiting room.
                  </p>
                </li>
                <li className="bg-zinc-800/60 border border-zinc-700 rounded-2xl p-6">
                  <h3 className="text-white font-semibold mb-2">3. Nothing needed from you</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    We bring our own water and power, so apartments, condos and workplaces all work.
                  </p>
                </li>
              </ol>
            </div>
          </section>

          {/* ── FAQ ── */}
          <section className="py-16 px-6 border-t border-zinc-800">
            <div className="max-w-3xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-8">{rich.faqHeading}</h2>
              <div className="flex flex-col gap-6">
                {rich.faqs.map((f) => (
                  <div key={f.q}>
                    <h3 className="text-white font-semibold mb-2">{f.q}</h3>
                    <p className="text-zinc-400 text-sm md:text-base leading-relaxed">{f.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ── Related ── */}
          <section className="bg-zinc-900 py-12 px-6 border-t border-zinc-800">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-display text-xl font-bold text-white mb-5">Related</h2>
              <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3">
                {rich.related.map((r) => (
                  <li key={r.href}>
                    <Link
                      href={r.href}
                      className="text-accent-light hover:text-accent text-sm font-medium underline underline-offset-2"
                    >
                      {r.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </>
      )}

      {/* ── Gallery (hidden when empty: never show an empty gallery) ── */}
      {photos.length > 0 && (
      <section className="py-16 px-6 border-t border-zinc-800">
        <div className="max-w-6xl mx-auto">
          {photos.length > 0 && (
            <p className="text-zinc-700 text-xs uppercase tracking-[0.2em] font-semibold mb-10 text-center">
              {photos.length} {photos.length === 1 ? "photo" : "photos"}
            </p>
          )}
          <GalleryGrid photos={photos} />
        </div>
      </section>
      )}

      {/* ── Bottom CTA ── */}
      <section className="border-t border-zinc-900 mt-8 py-24 px-6 text-center">
        <div className="max-w-lg mx-auto">
          <p className="text-zinc-600 text-xs uppercase tracking-[0.2em] font-semibold mb-5">
            Ready to get started?
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-4">
            Book your {config.title.toLowerCase()}
          </h2>
          <p className="text-zinc-500 text-sm leading-relaxed mb-9">
            Send a booking request and we'll confirm the details with you directly.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/book"
              className="bg-accent hover:bg-accent-hover text-white font-semibold px-8 py-3 rounded-lg shadow-md hover:scale-[1.02] transition-all duration-200 text-sm"
            >
              {config.bookLabel}
            </Link>
            <Link
              href="/services"
              className="border border-zinc-800 hover:border-zinc-600 text-zinc-500 hover:text-zinc-300 font-semibold px-8 py-3 rounded-lg transition-all duration-200 text-sm"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}

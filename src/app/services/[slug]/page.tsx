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
      "A single-stage machine polishing process that reduces light swirl marks and surface imperfections, dramatically improving your paint's gloss and depth. A noticeable upgrade from any standard detail.",
    category: "paint-enhancement",
    bookLabel: "Get a Quote",
  },
  "paint-correction": {
    title: "Paint Correction",
    subtitle: "Near-perfect paint, restored.",
    description:
      "A multi-stage machine polishing process that systematically reduces or removes scratches, swirl marks, water spots, and oxidation. The result is paint that reflects light the way it was designed to — deep, clear, and flawless.",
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
// Ceramic Coating is the model page (Dec 15, 2026); the other five follow it.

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

const MOBILE_INTRO =
  "The work is done at your home or workplace in Taunton and nearby towns. We bring our own water and power, so no hookups or shop visit are needed.";
const MOBILE_FAQ: Faq = {
  q: "Do you come to me?",
  a: "Yes. CMT Detailing is fully mobile. We work at your home or workplace and bring our own water and power, so no hookups or shop visit are needed.",
};
const PLANS_FAQ: Faq = {
  q: "Do you offer maintenance plans?",
  a: "Yes. Monthly ($120–$160 per visit), Bi-Weekly ($90–$130 per visit) and Weekly ($60–$100 per visit) plans are available. An initial detail or coating is required before enrollment.",
};
const ENH_VS_CORR_FAQ: Faq = {
  q: "Paint enhancement or paint correction: which do I need?",
  a: "Enhancement suits vehicles with light swirl marks looking for a noticeable improvement. Correction is for owners wanting near-perfect paint and maximum visual impact. Not sure which one fits your car? Send a request and we'll confirm the details with you.",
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
        a: "1-Year Protection starts at $1,000, the 7-Year Coating is $1,500–$1,800, and the 9-Year Coating starts at $2,000. Send a request with your vehicle and we'll confirm the details with you directly.",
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
  "full-detail": {
    h1: "Full Detail in Taunton, MA",
    metaDescription:
      "Mobile full detail in Taunton, MA, $250–$350. Full interior cleaning plus exterior wash and decontamination, done at your home or workplace. Send a request.",
    intro: [
      "A complete interior and exterior reset to bring your vehicle back to a like-new condition. Full interior cleaning is combined with a detailed exterior treatment, the best option when your vehicle needs a thorough refresh inside and out.",
      MOBILE_INTRO,
    ],
    tiersHeading: "Full detail price",
    tiers: [
      {
        name: "Full Detail",
        price: "$250–$350",
        includes: ["Full interior cleaning", "Exterior wash & decontamination", "Interior & exterior finishing"],
        bestFor: "Vehicles that need a full reset inside and out.",
        badge: "Most Popular",
      },
    ],
    compare: {
      heading: "Full detail vs. interior or exterior only",
      body: [
        "A Full Detail covers the inside and outside in one visit. If only the inside needs work, an Interior Detail is $150–$250. If only the outside needs work, an Exterior Detail is $100–$180.",
        "For paint with swirl marks or scratches, Paint Enhancement (from $500) and Paint Correction ($800–$1,200+) are machine polishing services that go beyond a detail.",
      ],
    },
    faqHeading: "Full detail questions",
    faqs: [
      {
        q: "How much does a full detail cost in Taunton, MA?",
        a: "A Full Detail is $250–$350. Send a request with your vehicle and we'll confirm the details with you directly.",
      },
      {
        q: "What's included in a full detail?",
        a: "Full interior cleaning, an exterior wash and decontamination, and interior and exterior finishing.",
      },
      {
        q: "What's the difference between a full detail and an interior detail?",
        a: "An Interior Detail ($150–$250) covers the inside only. A Full Detail adds the exterior wash, decontamination and finishing, so the whole vehicle is done in one visit.",
      },
      MOBILE_FAQ,
      PLANS_FAQ,
    ],
    related: [
      { label: "Interior detail in Taunton", href: "/services/interior-detail" },
      { label: "Exterior detail in Taunton", href: "/services/exterior-detail" },
      { label: "Paint enhancement in Taunton", href: "/services/paint-enhancement" },
      { label: "Ceramic coating in Taunton", href: "/services/ceramic-coating" },
      { label: "All services and prices", href: "/services" },
      { label: "Towns we serve", href: "/locations" },
    ],
  },
  "paint-correction": {
    h1: "Paint Correction in Taunton, MA",
    metaDescription:
      "Paint correction in Taunton, MA, $800–$1,200+. Multi-stage machine polishing that reduces or removes scratches and swirl marks, done at your home. Send a request.",
    intro: [
      "A multi-step machine polishing process that restores your paint to near-perfect condition. It reduces or removes scratches, swirl marks, water spots and oxidation for deep, clear gloss.",
      MOBILE_INTRO,
    ],
    tiersHeading: "Paint correction price",
    tiers: [
      {
        name: "Paint Correction",
        price: "$800–$1,200+",
        includes: ["Reduces scratches & swirl marks", "Deep gloss restoration", "Precision machine polishing"],
        bestFor: "Owners wanting near-perfect paint and maximum visual impact.",
      },
    ],
    compare: {
      heading: "Paint correction vs. paint enhancement",
      body: [
        "Enhancement is a single-stage machine polish that reduces light swirl marks (from $500). Correction is a multi-stage polish that reduces or removes scratches, swirl marks, water spots and oxidation ($800–$1,200+).",
        "Paint correction is also included in the 9-Year Ceramic Coating (from $2,000): the paint is corrected first, then protected.",
      ],
    },
    faqHeading: "Paint correction questions",
    faqs: [
      {
        q: "How much does paint correction cost in Taunton, MA?",
        a: "Paint Correction is $800–$1,200+. Send a request with your vehicle and we'll confirm the details with you directly.",
      },
      ENH_VS_CORR_FAQ,
      {
        q: "Is paint correction included in a ceramic coating?",
        a: "The 9-Year Coating includes paint correction. The 7-Year includes paint enhancement, and the 1-Year includes a light polish.",
      },
      MOBILE_FAQ,
    ],
    related: [
      { label: "Paint enhancement in Taunton", href: "/services/paint-enhancement" },
      { label: "Ceramic coating in Taunton", href: "/services/ceramic-coating" },
      { label: "Full detail in Taunton", href: "/services/full-detail" },
      { label: "All services and prices", href: "/services" },
      { label: "Towns we serve", href: "/locations" },
    ],
  },
  "paint-enhancement": {
    h1: "Paint Enhancement in Taunton, MA",
    metaDescription:
      "Paint enhancement in Taunton, MA from $500. Single-stage machine polish that reduces light swirl marks and boosts gloss, done at your home. Send a request.",
    intro: [
      "A single-stage machine polish that reduces light swirl marks and surface imperfections and noticeably improves your paint's gloss, depth and clarity. It's an ideal upgrade from a standard detail.",
      MOBILE_INTRO,
    ],
    tiersHeading: "Paint enhancement price",
    tiers: [
      {
        name: "Paint Enhancement",
        price: "From $500",
        includes: ["Light swirl reduction", "Gloss & depth enhancement", "Ideal upgrade from a standard detail"],
        bestFor: "Vehicles with light swirl marks looking for a noticeable improvement.",
      },
    ],
    compare: {
      heading: "Paint enhancement vs. paint correction",
      body: [
        "Enhancement is a single-stage machine polish that reduces light swirl marks (from $500). Correction is a multi-stage polish that reduces or removes scratches, swirl marks, water spots and oxidation ($800–$1,200+).",
        "Paint enhancement is also included in the 7-Year Ceramic Coating ($1,500–$1,800): the paint is improved first, then protected.",
      ],
    },
    faqHeading: "Paint enhancement questions",
    faqs: [
      {
        q: "How much does paint enhancement cost in Taunton, MA?",
        a: "Paint Enhancement starts at $500. Send a request with your vehicle and we'll confirm the details with you directly.",
      },
      ENH_VS_CORR_FAQ,
      {
        q: "Is paint enhancement included in a ceramic coating?",
        a: "The 7-Year Coating includes paint enhancement. The 9-Year includes paint correction, and the 1-Year includes a light polish.",
      },
      MOBILE_FAQ,
    ],
    related: [
      { label: "Paint correction in Taunton", href: "/services/paint-correction" },
      { label: "Ceramic coating in Taunton", href: "/services/ceramic-coating" },
      { label: "Exterior detail in Taunton", href: "/services/exterior-detail" },
      { label: "All services and prices", href: "/services" },
      { label: "Towns we serve", href: "/locations" },
    ],
  },
  "interior-detail": {
    h1: "Interior Detail in Taunton, MA",
    metaDescription:
      "Mobile interior detailing in Taunton, MA, $150–$250. Vacuum, deep surface cleaning, plastics, trim and windows, done at your home or workplace. Send a request.",
    intro: [
      "A deep interior cleaning designed to restore cleanliness, comfort and freshness, covering vacuuming, steam cleaning, plastics, leather, glass and odor elimination.",
      MOBILE_INTRO,
    ],
    tiersHeading: "Interior detail price",
    tiers: [
      {
        name: "Interior Detail",
        price: "$150–$250",
        includes: ["Full vacuum and debris removal", "Deep surface cleaning", "Plastics and trim restored", "Windows cleaned"],
        bestFor: "Vehicles needing a full interior refresh or heavy use cleaning.",
      },
    ],
    addOns: "Add-ons: pet hair removal and stain removal, priced by quote.",
    compare: {
      heading: "Interior detail vs. full detail",
      body: [
        "An Interior Detail focuses on the inside of your vehicle. A Full Detail ($250–$350) combines full interior cleaning with an exterior wash and decontamination, for a full reset inside and out.",
        "If only the outside needs attention, an Exterior Detail ($100–$180) covers hand wash, wheels and tires, paint decontamination and a protective finish.",
      ],
    },
    faqHeading: "Interior detail questions",
    faqs: [
      {
        q: "How much does an interior detail cost in Taunton, MA?",
        a: "An Interior Detail is $150–$250. Send a request with your vehicle and we'll confirm the details with you directly.",
      },
      {
        q: "What's included in an interior detail?",
        a: "A full vacuum and debris removal, deep surface cleaning, plastics and trim restored, and windows cleaned.",
      },
      {
        q: "Can you remove pet hair and stains?",
        a: "Yes. Pet hair removal and stain removal are available as add-ons, priced by quote.",
      },
      MOBILE_FAQ,
      PLANS_FAQ,
    ],
    related: [
      { label: "Full detail in Taunton", href: "/services/full-detail" },
      { label: "Exterior detail in Taunton", href: "/services/exterior-detail" },
      { label: "All services and prices", href: "/services" },
      { label: "Towns we serve", href: "/locations" },
    ],
  },
  "exterior-detail": {
    h1: "Exterior Detail in Taunton, MA",
    metaDescription:
      "Mobile exterior detailing in Taunton, MA, $100–$180. Hand wash, wheels and tires, paint decontamination and a protective finish at your home. Send a request.",
    intro: [
      "A thorough exterior cleaning that goes beyond a standard wash: hand wash, clay bar decontamination, wheel and tire treatment, and a protective finish to restore shine and protect your vehicle's finish.",
      MOBILE_INTRO,
    ],
    tiersHeading: "Exterior detail price",
    tiers: [
      {
        name: "Exterior Detail",
        price: "$100–$180",
        includes: ["Hand wash & dry", "Wheels and tires cleaned", "Paint decontamination", "Protective finish applied"],
        bestFor: "Maintaining your vehicle's exterior and restoring shine.",
      },
    ],
    addOns: "Add-ons: glass coating $75–$150, wheel coating $150–$300.",
    compare: {
      heading: "Exterior detail vs. paint enhancement",
      body: [
        "An Exterior Detail cleans and protects your paint. Paint Enhancement (from $500) is a single-stage machine polish that reduces light swirl marks and improves gloss and depth.",
        "For the inside and outside together, a Full Detail ($250–$350) combines full interior cleaning with an exterior wash and decontamination.",
      ],
    },
    faqHeading: "Exterior detail questions",
    faqs: [
      {
        q: "How much does an exterior detail cost in Taunton, MA?",
        a: "An Exterior Detail is $100–$180. Send a request with your vehicle and we'll confirm the details with you directly.",
      },
      {
        q: "What's included in an exterior detail?",
        a: "A hand wash and dry, wheels and tires cleaned, paint decontamination with a clay bar, and a protective finish applied.",
      },
      {
        q: "Will an exterior detail take out swirl marks?",
        a: "An Exterior Detail cleans and protects the paint. For light swirl marks, Paint Enhancement is a single-stage machine polish that reduces them. For scratches, swirl marks, water spots and oxidation, Paint Correction is a multi-stage polish that reduces or removes them.",
      },
      MOBILE_FAQ,
    ],
    related: [
      { label: "Interior detail in Taunton", href: "/services/interior-detail" },
      { label: "Full detail in Taunton", href: "/services/full-detail" },
      { label: "Paint enhancement in Taunton", href: "/services/paint-enhancement" },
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
            className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-zinc-200 text-xs tracking-widest uppercase font-medium transition-colors mb-8"
          >
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            All Services
          </Link>

          <p className="text-zinc-400 text-xs font-semibold uppercase tracking-[0.25em] mb-4">
            CMT Detailing · Mobile Service
          </p>

          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-4">
            {rich ? rich.h1 : config.title}
          </h1>

          <p className="text-zinc-300 text-base md:text-lg font-medium mb-6 tracking-wide">
            {config.subtitle}
          </p>

          {rich ? (
            <div className="mb-10">
              {rich.intro.map((para) => (
                <p key={para} className="text-zinc-300 text-sm md:text-base leading-relaxed max-w-xl mx-auto mb-5">
                  {para}
                </p>
              ))}
            </div>
          ) : (
            <p className="text-zinc-300 text-sm md:text-base leading-relaxed max-w-xl mx-auto mb-10">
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
              <div className={rich.tiers.length === 1 ? "max-w-md mx-auto" : "grid grid-cols-1 md:grid-cols-3 gap-6"}>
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
                    <p className="text-zinc-300 text-xs leading-relaxed">
                      <span className="font-semibold text-zinc-200">Best for: </span>
                      {t.bestFor}
                    </p>
                  </div>
                ))}
              </div>
              {rich.addOns && <p className="text-zinc-300 text-sm text-center mt-8">{rich.addOns}</p>}
            </div>
          </section>

          {/* ── Compare ── */}
          <section className="py-16 px-6 border-t border-zinc-800">
            <div className="max-w-3xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-6">{rich.compare.heading}</h2>
              {rich.compare.body.map((para) => (
                <p key={para} className="text-zinc-300 text-base leading-relaxed mb-4">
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
                  <p className="text-zinc-300 text-sm leading-relaxed">
                    Book online and we&apos;ll confirm the details with you directly.
                  </p>
                </li>
                <li className="bg-zinc-800/60 border border-zinc-700 rounded-2xl p-6">
                  <h3 className="text-white font-semibold mb-2">2. We come to you</h3>
                  <p className="text-zinc-300 text-sm leading-relaxed">
                    Home, office or wherever your car is parked. No drop-off, no waiting room.
                  </p>
                </li>
                <li className="bg-zinc-800/60 border border-zinc-700 rounded-2xl p-6">
                  <h3 className="text-white font-semibold mb-2">3. Nothing needed from you</h3>
                  <p className="text-zinc-300 text-sm leading-relaxed">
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
                    <p className="text-zinc-300 text-sm md:text-base leading-relaxed">{f.a}</p>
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
            <p className="text-zinc-400 text-xs uppercase tracking-[0.2em] font-semibold mb-10 text-center">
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
          <p className="text-zinc-400 text-xs uppercase tracking-[0.2em] font-semibold mb-5">
            Ready to get started?
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-4">
            Book your {config.title.toLowerCase()}
          </h2>
          <p className="text-zinc-300 text-sm leading-relaxed mb-9">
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
              className="border border-zinc-800 hover:border-zinc-600 text-zinc-300 hover:text-white font-semibold px-8 py-3 rounded-lg transition-all duration-200 text-sm"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}

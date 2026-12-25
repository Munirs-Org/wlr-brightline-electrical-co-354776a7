// A54: build-time site metadata — derived from the site's own built content
// (never the seo_intake draft, never handoff provenance). Fields absent at
// derivation render NOTHING (honest omission, D-017).

// RUN 4f4f4376 (2026-09-30): the old emitter narrowed META with "as const", so
// an ABSENT field could not even be guarded-accessed — the first build with an
// origin shipped canonical/jsonLd but no description, and Next's typecheck died
// on "Property 'description' does not exist". The generated component's META
// carries the full optional STRUCTURE, never a literal narrowing.
interface SiteMetaShape {
  title?: string;
  description?: string;
  canonical?: string;
  openGraph?: { title: string; description: string; url: string; type: string };
  twitter?: { card: string; title: string; description: string };
  jsonLd?: Record<string, unknown>;
}

const META: SiteMetaShape = {
  "title": "Brightline Electrical Co.",
  "description": "Brightline Electrical Co. — Residential in Austin Electrical work for Austin-area homes, from panel upgrades and EV chargers to lighting and outlet repairs.",
  "canonical": "https://wlr-brightline-electrical-co-354776a7.vercel.app/",
  "openGraph": {
    "title": "Brightline Electrical Co.",
    "description": "Brightline Electrical Co. — Residential in Austin Electrical work for Austin-area homes, from panel upgrades and EV chargers to lighting and outlet repairs.",
    "url": "https://wlr-brightline-electrical-co-354776a7.vercel.app/",
    "type": "website"
  },
  "twitter": {
    "card": "summary",
    "title": "Brightline Electrical Co.",
    "description": "Brightline Electrical Co. — Residential in Austin Electrical work for Austin-area homes, from panel upgrades and EV chargers to lighting and outlet repairs."
  },
  "jsonLd": {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Brightline Electrical Co.",
    "url": "https://wlr-brightline-electrical-co-354776a7.vercel.app/",
    "description": "Brightline Electrical Co. — Residential in Austin Electrical work for Austin-area homes, from panel upgrades and EV chargers to lighting and outlet repairs."
  }
};

export function SiteMetadataHead() {
  return (
    <>
      {META.canonical ? <link rel="canonical" href={META.canonical} /> : null}
      {META.description ? <meta name="description" content={META.description} /> : null}
      {META.openGraph ? (
        <>
          <meta property="og:title" content={META.openGraph.title} />
          <meta property="og:description" content={META.openGraph.description} />
          <meta property="og:url" content={META.openGraph.url} />
          <meta property="og:type" content={META.openGraph.type} />
        </>
      ) : null}
      {META.twitter ? (
        <>
          <meta name="twitter:card" content={META.twitter.card} />
          <meta name="twitter:title" content={META.twitter.title} />
          <meta name="twitter:description" content={META.twitter.description} />
        </>
      ) : null}
      {META.jsonLd ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(META.jsonLd) }} /> : null}
    </>
  );
}

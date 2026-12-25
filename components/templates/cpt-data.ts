/**
 * Platform-owned (DESIGN-QUAL-1). Typed, null-safe view over a CPT post's JSON — never edit by hand.
 * Templates call readCptView(data) and render only from the returned CptView.
 */
export interface CptHero { headline: string; subheadline: string; ctaText: string; ctaLink: string }
export interface CptStat { value: string; label: string }
export interface CptTable { headers: string[]; rows: string[][] }
export interface CptSection {
  id: string;
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  bullets: string[];
  stats: CptStat[];
  table: CptTable | null;
  layoutHint: string;
  /** Section photo (public URL) or null — render it in the band (split / banner), never skip a present one. */
  imageUrl: string | null;
  imageAlt: string;
}
export interface CptFeature { title: string; description: string }
export interface CptStep { title: string; description: string }
export interface CptProcess { heading: string; steps: CptStep[] }
export interface CptFaq { question: string; answer: string }
export interface CptLink { label: string; href: string }
export interface CptCta { headline: string; description: string; buttonText: string; buttonLink: string }
export interface CptSeo { metaTitle: string; metaDescription: string; firstH2: string }
export interface CptOptionValue { label: string; available: boolean; priceDelta: number }
export interface CptOption { name: string; values: CptOptionValue[] }
/** COMMERCE-CAT-1: owner product facts — price null = no price given (enquiry only). */
export interface CptProduct {
  price: number | null;
  currency: string;
  options: CptOption[];
  specifications: CptStat[];
}
export interface CptView {
  title: string;
  slug: string;
  category: string;
  tags: string[];
  /** null when missing or pointing at an internal/localhost URL that would not render publicly. */
  featuredImageUrl: string | null;
  hero: CptHero;
  sections: CptSection[];
  /** Benefit cards (render as a card grid). */
  features: CptFeature[];
  /** How it works (render as numbered steps). */
  process: CptProcess;
  faqs: CptFaq[];
  cta: CptCta;
  relatedLinks: CptLink[];
  availableServices: CptLink[];
  parentService: CptLink | null;
  parentArea: CptLink | null;
  seo: CptSeo;
  /** Non-null on product pages: render <ProductPurchaseActions> from it. */
  product: CptProduct | null;
}

type Obj = Record<string, unknown>;
const obj = (v: unknown): Obj => (v !== null && typeof v === "object" && !Array.isArray(v) ? (v as Obj) : {});
const str = (v: unknown): string => (typeof v === "string" ? v.trim() : typeof v === "number" ? String(v) : "");
const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const strs = (v: unknown): string[] => arr(v).map(str).filter((s) => s.length > 0);
const pick = (data: Obj, content: Obj, key: string): unknown =>
  data[key] !== undefined && data[key] !== null ? data[key] : content[key];

function toLink(v: unknown): CptLink | null {
  if (typeof v === "string") return v.startsWith("/") || v.startsWith("http") ? { label: v, href: v } : null;
  const o = obj(v);
  const href = str(o.href) || str(o.url) || str(o.link) || str(o.fullUrl) || str(o.route);
  const label = str(o.label) || str(o.title) || str(o.name);
  return href && label ? { label, href } : null;
}
const toLinks = (v: unknown): CptLink[] => arr(v).map(toLink).filter((l): l is CptLink => l !== null);

function publicImage(u: string): string | null {
  if (!u || u.includes("/api/sites/") || u.includes("localhost")) return null;
  return u;
}

function toSection(v: unknown, index: number): CptSection {
  const o = obj(v);
  const t = obj(o.table);
  const headers = strs(t.headers);
  const rows = arr(t.rows).map(strs).filter((r) => r.length > 0);
  return {
    id: str(o.id) || `section-${index + 1}`,
    eyebrow: str(o.eyebrow),
    heading: str(o.heading) || str(o.title),
    paragraphs: strs(o.paragraphs),
    bullets: strs(o.bullets),
    stats: arr(o.stats)
      .map((s) => ({ value: str(obj(s).value), label: str(obj(s).label) }))
      .filter((s) => s.value.length > 0 || s.label.length > 0),
    table: headers.length > 0 || rows.length > 0 ? { headers, rows } : null,
    layoutHint: str(o.layoutHint),
    imageUrl: null,
    imageAlt: "",
  };
}

export function readCptView(input: unknown): CptView {
  const data = obj(input);
  const content = obj(data.content);
  const seoO = obj(pick(data, content, "seoMetadata"));
  const seo: CptSeo = { metaTitle: str(seoO.metaTitle), metaDescription: str(seoO.metaDescription), firstH2: str(seoO.firstH2) };
  const heroO = obj(pick(data, content, "hero"));
  const title = str(data.title) || str(content.title);
  const hero: CptHero = {
    headline: str(heroO.headline) || title,
    subheadline: str(heroO.subheadline),
    ctaText: str(heroO.ctaText),
    ctaLink: str(heroO.ctaLink),
  };

  let sections = arr(pick(data, content, "sections")).map(toSection).filter((s) => s.heading.length > 0);
  const hasStructuredSections = sections.length > 0;
  if (sections.length === 0) {
    // Older drafts: synthesize sections from overview / features / process (same data, typed).
    const overview = strs(pick(data, content, "overview"));
    const features = arr(pick(data, content, "features")).map(obj);
    const steps = arr(obj(pick(data, content, "process")).steps).map(obj);
    sections = [];
    if (overview.length > 0) {
      sections.push({ id: "overview", eyebrow: "", heading: seo.firstH2 || title, paragraphs: overview, bullets: [], stats: [], table: null, layoutHint: "", imageUrl: null, imageAlt: "" });
    }
    if (features.length > 0) {
      sections.push({
        id: "features", eyebrow: "", heading: str(content.featuresHeading) || "Highlights", paragraphs: [],
        bullets: features.map((f) => [str(f.title), str(f.description)].filter((x) => x.length > 0).join(" — ")).filter((x) => x.length > 0),
        stats: [], table: null, layoutHint: "", imageUrl: null, imageAlt: "",
      });
    }
    if (steps.length > 0) {
      sections.push({
        id: "process", eyebrow: "", heading: str(obj(pick(data, content, "process")).heading) || "Process", paragraphs: [],
        bullets: steps.map((s) => [str(s.title), str(s.description)].filter((x) => x.length > 0).join(" — ")).filter((x) => x.length > 0),
        stats: [], table: null, layoutHint: "", imageUrl: null, imageAlt: "",
      });
    }
  }

  // Section photos: matched by section id, else by position.
  const images = arr(pick(data, content, "sectionImages")).map(obj)
    .map((i) => ({ id: str(i.sectionId), url: publicImage(str(i.url)), alt: str(i.alt) }))
    .filter((i) => i.url !== null);
  sections = sections.map((sec, i) => {
    const img = images.find((im) => im.id === sec.id) ?? images[i];
    return img ? { ...sec, imageUrl: img.url, imageAlt: img.alt || sec.heading } : sec;
  });
  const procO = obj(pick(data, content, "process"));
  const toItem = (v: unknown) => ({ title: str(obj(v).title), description: str(obj(v).description) });

  const ctaO = obj(pick(data, content, "cta"));
  const rawPrice = pick(data, content, "price");
  const rawOptions = arr(pick(data, content, "options"));
  const specO = obj(pick(data, content, "specifications"));
  const isProduct = typeof rawPrice === "number" || rawOptions.length > 0 || "ownerProduct" in content;
  const product: CptProduct | null = isProduct
    ? {
        price: typeof rawPrice === "number" && Number.isFinite(rawPrice) && rawPrice > 0 ? rawPrice : null,
        currency: str(pick(data, content, "currency")) || "USD",
        options: rawOptions
          .map((o) => ({
            name: str(obj(o).name),
            values: arr(obj(o).values).map((v) => ({
              label: typeof v === "string" ? v.trim() : str(obj(v).label),
              available: obj(v).available !== false,
              priceDelta: typeof obj(v).priceDelta === "number" ? (obj(v).priceDelta as number) : 0,
            })).filter((v) => v.label.length > 0),
          }))
          .filter((o) => o.name.length > 0 && o.values.length > 0),
        specifications: Object.entries(specO)
          .map(([label, value]) => ({ label, value: str(value) }))
          .filter((sp) => sp.value.length > 0),
      }
    : null;
  return {
    title,
    slug: str(data.slug),
    category: str(data.category),
    tags: strs(data.tags),
    featuredImageUrl: publicImage(str(data.featuredImageUrl) || str(content.featuredImageUrl)),
    hero,
    sections,
    // Older drafts already folded features/process into sections — never render them twice.
    features: hasStructuredSections ? arr(pick(data, content, "features")).map(toItem).filter((f) => f.title.length > 0) : [],
    process: {
      heading: hasStructuredSections ? str(procO.headline) || str(procO.heading) : "",
      steps: hasStructuredSections ? arr(procO.steps).map(toItem).filter((st) => st.title.length > 0) : [],
    },
    faqs: arr(pick(data, content, "faqs"))
      .map((f) => ({ question: str(obj(f).question), answer: str(obj(f).answer) }))
      .filter((f) => f.question.length > 0 && f.answer.length > 0),
    cta: {
      headline: str(ctaO.headline),
      description: str(ctaO.description),
      buttonText: str(ctaO.buttonText),
      buttonLink: str(ctaO.buttonLink),
    },
    relatedLinks: toLinks(pick(data, content, "relatedLinks")),
    availableServices: toLinks(pick(data, content, "availableServices")),
    parentService: toLink(pick(data, content, "parentService")),
    parentArea: toLink(pick(data, content, "parentArea")),
    seo,
    product,
  };
}

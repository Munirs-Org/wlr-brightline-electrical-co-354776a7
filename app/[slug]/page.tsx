// app/[slug]/page.tsx
// Unified Multi-CPT Root-Slug Dispatcher (DESIGN-AUTO-5, includeParentSlug: false collision fix).
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import rootSlugRegistry from "@/data/collections/root-slug-registry.json";
import { LocalServiceTemplate } from "@/components/templates/LocalServiceTemplate";
import { PostTemplate } from "@/components/templates/PostTemplate";

interface RegistryEntry {
  postTypeSlug: string;
  singularName: string;
  templateName: string;
}

const REGISTRY = rootSlugRegistry as Record<string, RegistryEntry>;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return Object.keys(REGISTRY).map((slug) => ({ slug }));
}

async function loadRootPost(slug: string): Promise<{ entry: RegistryEntry; post: any } | null> {
  const entry = REGISTRY[slug];
  if (!entry) return null;
  try {
    const mod = await import(`@/data/collections/${entry.postTypeSlug}/${slug}.json`);
    const raw = mod.default ?? mod;
    const contentObj = raw && typeof raw.content === "object" && raw.content !== null ? raw.content : {};
    return { entry, post: { ...contentObj, ...raw, content: contentObj } };
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const loaded = await loadRootPost(slug);
  if (!loaded) return { title: "Page Not Found" };

  const { post } = loaded;
  const meta = post.seoMetadata || {};
  const isNoIndex = Boolean(meta.noindex || post.noindex || post.content?.noindex);
  return {
    title: meta.metaTitle || post.title,
    description: meta.metaDescription || post.excerpt || `Learn more about ${post.title}.`,
    robots: isNoIndex ? { index: false, follow: true } : { index: true, follow: true },
  };
}

function renderTemplateFor(postTypeSlug: string, post: any) {
  switch (postTypeSlug) {
    case "local-services":
      return <LocalServiceTemplate data={post} />;
    case "blog":
      return <PostTemplate data={post} />;
    default:
      return null;
  }
}

function serializeJsonLdGraph(raw: unknown): string | null {
  if (Array.isArray(raw)) {
    if (raw.length === 0) return null;
    if (raw.length === 1 && raw[0] && typeof raw[0] === "object" && "@graph" in (raw[0] as Record<string, unknown>)) {
      return JSON.stringify(raw[0]).replace(/</g, "\\u003c");
    }
    const graph = raw.flatMap((node) => {
      if (!node || typeof node !== "object") return [];
      const rec = node as Record<string, unknown>;
      if (Array.isArray(rec["@graph"])) return rec["@graph"];
      const { "@context": _ctx, ...rest } = rec;
      return [rest];
    });
    if (graph.length === 0) return null;
    return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  }
  if (raw && typeof raw === "object") {
    return JSON.stringify(raw).replace(/</g, "\\u003c");
  }
  return null;
}

export default async function RootCptDispatcherPage({ params }: PageProps) {
  const { slug } = await params;
  const loaded = await loadRootPost(slug);
  if (!loaded) notFound();

  const { entry, post } = loaded;
  const jsonLdHtml = serializeJsonLdGraph(post.seoMetadata?.schemas);

  return (
    <>
      {jsonLdHtml && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdHtml }}
        />
      )}
      {renderTemplateFor(entry.postTypeSlug, post)}
    </>
  );
}

// components/sections/ListingData.tsx — platform-owned (LISTING-DESIGN-1): loads live collection items for useListing().
import type { ReactNode } from "react";
import { ListingProvider, type ListingItem } from "./listing-kit";

interface ManifestPost extends Omit<ListingItem, "image"> {
  featuredImageUrl?: string | null;
}

const isPublicImage = (url: string) => !/^(?:\/api\/sites\/|https?:\/\/(?:localhost|127\.0\.0\.1))/.test(url);

export async function ListingData({ postTypeSlug, category, children }: { postTypeSlug: string; category?: string; children: ReactNode }) {
  let posts: ManifestPost[] = [];
  try {
    const manifest = (await import(`@/data/collections/${postTypeSlug}-manifest.json`)).default as { posts?: ManifestPost[] };
    posts = Array.isArray(manifest.posts) ? manifest.posts : [];
  } catch {
    posts = [];
  }
  const cat = category?.toLowerCase().trim();
  const inCategory = cat ? posts.filter((p) => p.categoryName?.toLowerCase() === cat || p.categorySlug === cat) : posts;
  const items: ListingItem[] = (inCategory.length > 0 ? inCategory : posts).map((p) => ({
    ...p,
    image: p.featuredImageUrl && isPublicImage(p.featuredImageUrl) ? p.featuredImageUrl : null,
  }));
  return (
    <ListingProvider postTypeSlug={postTypeSlug} items={items}>
      {children}
    </ListingProvider>
  );
}

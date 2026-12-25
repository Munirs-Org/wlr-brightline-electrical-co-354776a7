// components/sections/listing-kit.tsx — platform-owned (LISTING-DESIGN-1): live listing behaviour; layout and look are the site's own.
"use client";

import React, { createContext, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import { FeedCardPurchase, type DynamicFeedClientItem } from "./DynamicPostFeedClient";
import { formatMoney, hasPriceDeltas, readProductOptions } from "./ProductOptions";

export interface ListingItem extends DynamicFeedClientItem {
  /** Public image URL, or null when the item has none. */
  image: string | null;
}

type ListingSort = "featured" | "price_asc" | "price_desc" | "alpha";

export interface Listing {
  slug: string;
  /** Items to render, after filter, search, sort and limit. */
  items: ListingItem[];
  /** Every item of this listing, before filters. */
  total: number;
  categories: string[];
  category: string;
  setCategory: (category: string) => void;
  query: string;
  setQuery: (query: string) => void;
  sort: ListingSort;
  setSort: (sort: ListingSort) => void;
  hasPrices: boolean;
}

const ListingContext = createContext<{ slug: string; items: ListingItem[] }>({ slug: "", items: [] });

export function ListingProvider({ postTypeSlug, items, children }: { postTypeSlug: string; items: ListingItem[]; children: ReactNode }) {
  const value = useMemo(() => ({ slug: postTypeSlug, items }), [postTypeSlug, items]);
  return <ListingContext.Provider value={value}>{children}</ListingContext.Provider>;
}

const isPriced = (item: ListingItem) => typeof item.price === "number" && item.price > 0;
const isServiceSlug = (slug: string) => /^(?:services|service-areas|local-services)$/.test(slug);
const RING = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";

/** Live items of a collection. The platform supplies the data for the page this component is on. */
export function useListing(postTypeSlug: string, options?: { limit?: number }): Listing {
  const data = useContext(ListingContext);
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<ListingSort>("featured");
  const limit = options?.limit;
  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = data.items.filter(
      (p) =>
        (category === "all" || p.categoryName === category) &&
        (!q || [p.title, p.categoryName, p.excerpt, ...(p.tags ?? [])].filter(Boolean).join(" ").toLowerCase().includes(q)),
    );
    if (sort === "price_asc") list.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
    else if (sort === "price_desc") list.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    else if (sort === "alpha") list.sort((a, b) => a.title.localeCompare(b.title));
    return limit ? list.slice(0, limit) : list;
  }, [data.items, category, query, sort, limit]);
  const categories = useMemo(() => [...new Set(data.items.map((p) => p.categoryName).filter((c): c is string => Boolean(c)))], [data.items]);
  return { slug: data.slug || postTypeSlug, items, total: data.items.length, categories, category, setCategory, query, setQuery, sort, setSort, hasPrices: data.items.some(isPriced) };
}

/** Category filter, search and sort. Renders nothing when there are too few items to filter. */
export function ListingControls({ listing, className = "", controlClassName = "" }: { listing: Listing; className?: string; controlClassName?: string }) {
  const showCategories = listing.categories.length >= 2 && listing.total >= 3;
  const showSearch = listing.total >= 8;
  const showSort = listing.total >= 4;
  if (!showCategories && !showSearch && !showSort) return null;
  const control = "h-10 border border-border bg-background px-3 text-sm text-foreground " + RING + " " + (controlClassName || "rounded-md");
  return (
    <div className={"flex flex-wrap items-center gap-2.5 " + className}>
      {showCategories
        ? ["all", ...listing.categories].map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={listing.category === c}
              onClick={() => listing.setCategory(c)}
              className={control + (listing.category === c ? " border-primary bg-primary text-primary-foreground" : " hover:border-primary")}
            >
              {c === "all" ? "All" : c}
            </button>
          ))
        : null}
      {showSearch ? (
        <input type="search" value={listing.query} onChange={(e) => listing.setQuery(e.target.value)} placeholder="Search" aria-label="Search this list" className={control + " sm:ml-auto"} />
      ) : null}
      {showSort ? (
        <select aria-label="Sort this list" value={listing.sort} onChange={(e) => listing.setSort(e.target.value as ListingSort)} className={control + (showSearch ? "" : " sm:ml-auto")}>
          <option value="featured">Featured</option>
          {listing.hasPrices ? <option value="price_asc">Price: low to high</option> : null}
          {listing.hasPrices ? <option value="price_desc">Price: high to low</option> : null}
          <option value="alpha">Name: A to Z</option>
        </select>
      ) : null}
    </div>
  );
}

/** Wraps the items: analytics list data plus an honest empty state. Give it the grid, row or rail classes. */
export function ListingItems({ listing, className = "", children }: { listing: Listing; className?: string; children: ReactNode }) {
  if (listing.items.length === 0) {
    return <p className="py-10 text-muted-foreground">{listing.total === 0 ? "New items are on the way." : "Nothing matches that filter."}</p>;
  }
  const data = listing.hasPrices
    ? { "data-ecommerce-list": JSON.stringify({ item_list_id: listing.slug, item_list_name: listing.slug.replace(/-/g, " ") }) }
    : {};
  return (
    <div className={className} {...data}>
      {children}
    </div>
  );
}

/** One item: the whole card links to its page through ListingTitle. Style it freely. */
export function ListingCard({ item, className = "", children }: { item: ListingItem; className?: string; children: ReactNode }) {
  const data = isPriced(item)
    ? { "data-ecommerce-item": JSON.stringify({ item_id: item.slug, item_name: item.title, price: item.price, ...(item.categoryName ? { item_category: item.categoryName } : {}) }) }
    : {};
  return (
    <article className={"group relative " + className} {...data}>
      {children}
    </article>
  );
}

export function ListingImage({ item, className = "" }: { item: ListingItem; className?: string }) {
  if (!item.image) return null;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={item.image} alt={item.title} loading="eager" decoding="sync" className={"object-cover " + className} />;
}

/** The item's name as an h3 whose link covers the whole card. */
export function ListingTitle({ item, className = "" }: { item: ListingItem; className?: string }) {
  const { slug } = useContext(ListingContext);
  const track = isPriced(item)
    ? { "data-ecommerce-action": "select_item" }
    : isServiceSlug(slug)
      ? { "data-track-action": slug === "service-areas" ? "service_area_click" : "service_click", "data-track-label": (slug === "service-areas" ? "area_" : "service_") + item.slug.replace(/-/g, "_") }
      : {};
  return (
    <h3 className={className}>
      <Link href={item.url} className={"rounded-sm after:absolute after:inset-0 after:content-[''] " + RING} {...track}>
        {item.title}
      </Link>
    </h3>
  );
}

/** Live price ("From" when options change it). Renders nothing for items without a price. */
export function ListingPrice({ item, className = "" }: { item: ListingItem; className?: string }) {
  if (!isPriced(item)) return null;
  return (
    <p className={"tabular-nums " + className}>
      {hasPriceDeltas(readProductOptions(item.options)) ? "From " : ""}
      {formatMoney(item.price ?? 0, item.currency)}
    </p>
  );
}

/** Add to Cart with option pickers for priced items, a quote button for services, nothing otherwise. */
export function ListingActions({ item, className = "", buttonClassName = "h-11 rounded-md px-5 text-sm" }: { item: ListingItem; className?: string; buttonClassName?: string }) {
  const { slug } = useContext(ListingContext);
  if (isPriced(item)) return <FeedCardPurchase post={item} image={item.image} className={className} buttonClassName={buttonClassName} showDetails={false} />;
  if (!isServiceSlug(slug)) return null;
  return (
    <div className={"relative z-10 " + className}>
      <button
        type="button"
        onClick={() => window.dispatchEvent(new CustomEvent("wlr:open-quote", { detail: { service: item.title, item: item.title, mode: "quote" } }))}
        className={"inline-flex shrink-0 items-center justify-center whitespace-nowrap bg-primary font-semibold text-primary-foreground hover:opacity-90 " + RING + " " + buttonClassName}
      >
        Request a Quote
      </button>
    </div>
  );
}

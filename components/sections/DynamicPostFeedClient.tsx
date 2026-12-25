// components/sections/DynamicPostFeedClient.tsx
"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ProductOptionPicker,
  addToCart,
  formatMoney,
  hasPriceDeltas,
  initialSelection,
  isSoldOut,
  missingOptions,
  readProductOptions,
  selectedPrice,
  variantLabel,
  type OptionSelection,
} from "./ProductOptions";

export interface DynamicFeedClientItem {
  id: string;
  title: string;
  slug: string;
  url: string;
  categorySlug?: string | null;
  categoryName?: string | null;
  tags: string[];
  excerpt?: string;
  price?: number;
  currency?: string;
  /** COMMERCE-CAT-1: owner-defined options (size, storage, range…). */
  options?: unknown;
  featuredImageUrl?: string | null;
  updatedAt: string;
}

/** COMMERCE-CAT-1: card purchase row — products with options open an inline picker before Add to Cart. */
export function FeedCardPurchase({
  post,
  image,
  className = "mt-auto border-t border-border/70 bg-card px-5 py-3.5",
  buttonClassName = "h-9 min-w-[116px] flex-1 rounded-lg px-3.5 text-xs",
  showDetails = true,
}: {
  post: DynamicFeedClientItem;
  image: string | null;
  className?: string;
  buttonClassName?: string;
  showDetails?: boolean;
}) {
  const opts = readProductOptions(post.options);
  const [open, setOpen] = useState(false);
  const [selection, setSelection] = useState<OptionSelection>(() => initialSelection(opts));
  const [added, setAdded] = useState(false);
  const base = typeof post.price === "number" ? post.price : 0;
  const currency = post.currency || "USD";
  const unit = selectedPrice(base, opts, selection);
  const missing = missingOptions(opts, selection);
  const soldOut = isSoldOut(opts);
  const needsChoice = opts.length > 0 && !open;
  const add = () => {
    if (soldOut || missing.length > 0) return;
    const variant = variantLabel(opts, selection);
    addToCart({ slug: post.slug, title: post.title, price: unit, currency, image, quantity: 1, ...(variant ? { variant } : {}) });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };
  return (
    <div className={"relative z-10 space-y-3 " + className}>
      {open && opts.length > 0 ? (
        <>
          <ProductOptionPicker compact options={opts} selection={selection} onChange={setSelection} currency={currency} idPrefix={"feed-" + post.slug} />
          {hasPriceDeltas(opts) ? <p className="text-sm font-bold tabular-nums text-foreground">{formatMoney(unit, currency)}</p> : null}
        </>
      ) : null}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          aria-expanded={opts.length > 0 ? open : undefined}
          disabled={soldOut || (open && missing.length > 0)}
          onClick={(e) => {
            e.stopPropagation();
            if (needsChoice) setOpen(true);
            else add();
          }}
          className={"inline-flex shrink-0 items-center justify-center whitespace-nowrap bg-primary font-semibold text-primary-foreground hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary " + buttonClassName}
        >
          {soldOut ? "Sold Out" : needsChoice ? "Choose Options" : missing.length > 0 ? "Select " + missing[0] : added ? "Added" : "Add to Cart"}
        </button>
        {showDetails ? (
          <Link
            href={post.url}
            className="whitespace-nowrap px-2 text-xs font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
          >
            View Details
          </Link>
        ) : null}
      </div>
    </div>
  );
}

export function DynamicPostFeedClient({
  posts,
  postTypeSlug,
  enableControls = false,
}: {
  posts: DynamicFeedClientItem[];
  postTypeSlug?: string;
  enableControls?: boolean;
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<"featured" | "price_asc" | "price_desc" | "alpha">("featured");
  const [addedSlug, setAddedSlug] = useState<string | null>(null);

  const normalizedType = (postTypeSlug || "").toLowerCase().trim();
  const isServiceLikeFeed =
    normalizedType === "services" ||
    normalizedType === "service-areas" ||
    normalizedType === "local-services";
  const isCommerceFeed =
    normalizedType === "" ||
    normalizedType === "products" ||
    normalizedType === "categories" ||
    normalizedType === "shop" ||
    // A store can call its products anything ("Pool Supplies"): a priced item is a product.
    (!isServiceLikeFeed && posts.some((p) => typeof p.price === "number" && p.price > 0));
  const searchPlaceholder = isCommerceFeed
    ? "Search catalog..."
    : normalizedType === "blog"
      ? "Search articles..."
      : normalizedType === "service-areas"
        ? "Search service areas..."
        : normalizedType === "services" || normalizedType === "local-services"
          ? "Search services..."
          : "Search...";

  const hasPricing = useMemo(
    () => isCommerceFeed && posts.some((p) => typeof p.price === "number" && p.price > 0),
    [isCommerceFeed, posts],
  );

  const { categories, categoryCounts } = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of posts) {
      if (p.categoryName && p.categoryName.trim()) {
        const name = p.categoryName.trim();
        counts.set(name, (counts.get(name) ?? 0) + 1);
      }
    }
    return { categories: Array.from(counts.keys()), categoryCounts: counts };
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = posts.filter((p) => {
      if (selectedCategory !== "all" && (p.categoryName || "").trim() !== selectedCategory) {
        return false;
      }
      if (q) {
        const hay = [p.title, p.categoryName, p.excerpt, ...(p.tags || [])].filter(Boolean).join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    const sorted = [...list];
    if (sortBy === "price_asc") {
      sorted.sort((a, b) => (a.price ?? Number.MAX_SAFE_INTEGER) - (b.price ?? Number.MAX_SAFE_INTEGER));
    } else if (sortBy === "price_desc") {
      sorted.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    } else if (sortBy === "alpha") {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    }
    return sorted;
  }, [posts, selectedCategory, searchQuery, sortBy]);

  const fmtPrice = (price: number, cur?: string) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: cur || "USD" }).format(price);

  return (
    <div className="space-y-6">
      {enableControls && (categories.length >= 2 || (hasPricing && posts.length >= 2) || posts.length > 4) ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card/60 p-4">
          <div className="flex flex-wrap items-center gap-2">
            {categories.length >= 2 ? (
              <>
                <button
                  type="button"
                  onClick={() => setSelectedCategory("all")}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${selectedCategory === "all" ? "bg-primary text-primary-foreground" : "border border-border bg-background text-foreground hover:border-primary"}`}
                >
                  All ({posts.length})
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${selectedCategory === cat ? "bg-primary text-primary-foreground" : "border border-border bg-background text-foreground hover:border-primary"}`}
                  >
                    {cat} ({categoryCounts.get(cat) ?? 0})
                  </button>
                ))}
              </>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 ml-auto">
            {posts.length >= 4 ? (
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={searchPlaceholder}
                aria-label={searchPlaceholder}
                className="h-9 rounded-lg border border-border bg-background px-3 text-xs text-foreground focus:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
            ) : null}
            <label htmlFor="wlr-feed-sort" className="sr-only">Sort items</label>
            <select
              id="wlr-feed-sort"
              aria-label="Sort items"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "featured" | "price_asc" | "price_desc" | "alpha")}
              className="h-9 rounded-lg border border-border bg-background px-3 text-xs font-medium text-foreground focus:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <option value="featured">Sort: Featured</option>
              {hasPricing ? <option value="price_asc">Price: Low to High</option> : null}
              {hasPricing ? <option value="price_desc">Price: High to Low</option> : null}
              <option value="alpha">Name: A to Z</option>
            </select>
          </div>
        </div>
      ) : null}

      {filteredPosts.length === 0 ? (
        <div className="py-10 text-center text-sm text-muted-foreground rounded-xl border border-border bg-card">
          No items match your current filter.
        </div>
      ) : (
        <div
          className={"grid grid-cols-1 gap-6 " + (filteredPosts.length === 1 ? "" : filteredPosts.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3")}
          {...(hasPricing ? { "data-ecommerce-list": JSON.stringify({ item_list_id: normalizedType || "products", item_list_name: (normalizedType || "products").replace(/-/g, " ") }) } : {})}
        >
          {filteredPosts.map((post) => {
            const safeImg =
              post.featuredImageUrl &&
              !post.featuredImageUrl.startsWith("/api/sites/") &&
              !post.featuredImageUrl.startsWith("http://localhost") &&
              !post.featuredImageUrl.startsWith("https://localhost") &&
              !post.featuredImageUrl.startsWith("http://127.0.0.1") &&
              !post.featuredImageUrl.startsWith("https://127.0.0.1")
                ? post.featuredImageUrl
                : null;
            const hasPrice = isCommerceFeed && typeof post.price === "number" && post.price > 0;
            return (
              <article
                key={post.id || post.slug}
                className={`relative group rounded-xl border border-border bg-card overflow-hidden hover:border-primary transition-colors flex flex-col ${filteredPosts.length === 1 ? "md:grid md:grid-cols-2" : ""}`}
                {...(hasPrice ? { "data-ecommerce-item": JSON.stringify({ item_id: post.slug, item_name: post.title, price: post.price, ...(post.categoryName ? { item_category: post.categoryName } : {}) }) } : {})}
              >
                {safeImg ? (
                  <div className={"aspect-video relative overflow-hidden bg-muted" + (filteredPosts.length === 1 ? " md:row-span-2 md:aspect-[4/3]" : "")}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={safeImg}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="eager"
                      decoding="sync"
                    />
                  </div>
                ) : null}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    {post.categoryName ? (
                      <span className="inline-block text-xs font-semibold text-primary uppercase tracking-wide">
                        {post.categoryName}
                      </span>
                    ) : null}
                    <h3 className="font-semibold text-lg sm:text-xl leading-snug text-balance line-clamp-2 group-hover:text-primary transition-colors">
                      <Link
                        href={post.url}
                        className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-current rounded-sm after:absolute after:inset-0 after:content-['']"
                        {...(hasPrice ? { "data-ecommerce-action": "select_item" } : {})}
                        {...(isServiceLikeFeed ? { "data-track-action": normalizedType === "service-areas" ? "service_area_click" : "service_click", "data-track-label": (normalizedType === "service-areas" ? "area_" : "service_") + post.slug.replace(/-/g, "_") } : {})}
                      >
                        {post.title}
                      </Link>
                    </h3>
                    {hasPrice ? (
                      <p className="text-base font-bold tabular-nums text-foreground">
                        {hasPriceDeltas(readProductOptions(post.options)) ? "From " : ""}
                        {fmtPrice(post.price!, post.currency)}
                      </p>
                    ) : null}
                    {post.excerpt ? (
                      <p className="text-sm text-muted-foreground line-clamp-3">
                        {post.excerpt}
                      </p>
                    ) : null}
                  </div>
                  {post.tags && post.tags.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {post.tags.slice(0, 3).map((tag: string) => (
                        <span
                          key={tag}
                          className="text-[11px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>

                {hasPrice ? (
                  <FeedCardPurchase post={post} image={safeImg} />
                ) : isServiceLikeFeed ? (
                  <div className="relative z-10 mt-auto border-t border-border/70 px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 bg-card">
                    <Link
                      href={post.url}
                      className="text-xs font-semibold text-primary hover:underline whitespace-nowrap"
                    >
                      View Details →
                    </Link>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        window.dispatchEvent(
                          new CustomEvent("wlr:open-quote", {
                            detail: {
                              service: post.title,
                              item: post.title,
                              mode: "quote",
                            },
                          }),
                        );
                      }}
                      className="whitespace-nowrap shrink-0 inline-flex h-9 items-center justify-center rounded-lg bg-primary px-3.5 text-xs font-semibold text-primary-foreground hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      Request Quote
                    </button>
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

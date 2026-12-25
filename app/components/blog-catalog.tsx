"use client";

import Link from "next/link";
import {
  useListing,
  ListingItems,
  ListingCard,
  ListingImage,
  ListingTitle,
  type ListingItem,
} from "@/components/sections/listing-kit";

function Row({ item, lead, flip }: { item: ListingItem; lead?: boolean; flip?: boolean }) {
  const title = item.title ?? "";
  const href = item.slug ? `/blog/${item.slug}` : undefined;
  const extras = item as Partial<Record<"excerpt" | "categoryName", string>>;
  const excerpt = extras.excerpt ?? "";
  const caption = extras.categoryName ?? "";

  const bay = (
    <div
      className="grid min-w-0 self-stretch place-content-center rounded-[4px] border p-5 md:p-[clamp(20px,3vw,44px)]"
      style={{
        borderColor: "color-mix(in srgb, var(--foreground) 25%, transparent)",
        background: "var(--background, #101820)",
      }}
    >
      <div className="min-w-0">
        {caption ? (
          <p className="mb-2 font-body text-[clamp(13px,1vw,14px)] font-semibold leading-[1.45] tracking-[.02em] text-[var(--primary)]">
            {caption}
          </p>
        ) : null}
        <h3 className="max-w-[22ch] font-heading text-[clamp(20px,2vw,26px)] font-bold leading-[1.22] tracking-[-.02em] text-[var(--foreground)] underline decoration-1 underline-offset-4 group-hover:decoration-2">
          {title}
        </h3>
        <p className="mt-3 max-w-[38ch] font-body text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[#b9c5cf]">
          {excerpt}
        </p>
      </div>
    </div>
  );

  const photo = (
    <figure className="min-w-0">
      <div
        className="overflow-hidden rounded-[4px]"
        style={{ aspectRatio: "4 / 3" }}
      >
        <ListingImage item={item} className="h-full w-full object-cover" />
      </div>
      {caption ? (
        <figcaption className="mt-2 font-body text-[clamp(13px,1vw,14px)] font-semibold leading-[1.45] tracking-[.02em] text-[#b9c5cf]">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );

  const inner =
    lead === true ? (
      <>
        <div className="min-w-0 md:col-span-1">{bay}</div>
        <div className="min-w-0 md:col-span-2">{photo}</div>
      </>
    ) : flip ? (
      <>
        <div className="min-w-0 md:col-start-2 md:col-span-2">{bay}</div>
        <div className="min-w-0 md:col-start-1 md:row-start-1">{photo}</div>
      </>
    ) : (
      <>
        <div className="min-w-0 md:col-span-2">{bay}</div>
        <div className="min-w-0">{photo}</div>
      </>
    );

  const rowClasses = lead
    ? "grid grid-cols-1 gap-3 py-6 md:grid-cols-[minmax(0,4fr)_minmax(0,5fr)_minmax(0,5fr)] md:gap-x-8"
    : "grid grid-cols-1 gap-3 border-b py-6 md:grid-cols-[minmax(0,5fr)_minmax(0,4fr)] md:gap-x-8";

  if (href) {
    return (
      <Link
        href={href}
        data-track-action="service_click"
        data-track-label={`blog_${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`}
        className="group relative block min-h-[44px] rounded-[4px] border-transparent outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--surface)] hover:[&>div:first-child]:border-[var(--primary)] motion-reduce:transition-none"
      >
        <ListingCard item={item} className={rowClasses}>
          {inner}
        </ListingCard>
      </Link>
    );
  }

  return (
    <article className={rowClasses}>
      <ListingCard item={item} className="contents">
        {inner}
      </ListingCard>
    </article>
  );
}

export default function BlogCatalog() {
  const listing = useListing("blog");
  const items: ListingItem[] = listing.items ?? [];
  const [lead, ...rest] = items;

  return (
    <section
      id="residential-blog-overview"
      data-analytics-section="blog-catalog"
      className="w-full py-[clamp(40px,3.33333vw,64px)]"
      style={{ background: "var(--surface, #18222c)" }}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-3 h-[2px] w-6 bg-[var(--primary)]" aria-hidden="true" />
        <h2 className="max-w-[30ch] font-heading text-[clamp(28px,3.4vw,48px)] font-[750] leading-[1.12] tracking-[-.035em] text-[var(--foreground)]">
          Residential Blog Overview
        </h2>
        <div
          className="mt-5 mb-6 h-px w-full"
          style={{ background: "color-mix(in srgb, var(--foreground) 25%, transparent)" }}
          aria-hidden="true"
        />

        <ListingItems listing={listing} className="flex flex-col">
          {items.length === 0 || !lead ? null : (
            <>
              <Row item={lead} lead />
              {rest.map((item, i) => (
                <Row key={item.id ?? i} item={item} flip={i % 2 === 1} />
              ))}
            </>
          )}
        </ListingItems>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import {
  useListing,
  ListingItems,
  ListingCard,
  ListingTitle,
} from "@/components/sections/listing-kit";

const CITY_HREFS: Record<string, string> = {
  "Austin, TX": "/service-areas/austin-tx",
  "Round Rock, TX": "/service-areas/round-rock-tx",
  "Cedar Park, TX": "/service-areas/cedar-park-tx",
  "Georgetown, TX": "/service-areas/georgetown-tx",
  "Pflugerville, TX": "/service-areas/pflugerville-tx",
};

export default function ServiceAreasServiceAreaCatalog() {
  const listing = useListing("service-areas");
  const items = listing.items ?? [];
  const [lead, ...rest] = items;

  return (
    <section
      id="city-coverage"
      data-analytics-section="service_area_catalog"
      className="border-t border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)]"
      style={{ paddingBlock: "clamp(40px,3.33333vw,64px)" }}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* Intro stack */}
        <div className="flex flex-col gap-3">
          <p className="flex items-center gap-3 font-body text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[.02em] text-[var(--foreground)]">
            <span
              aria-hidden="true"
              className="inline-block h-[2px] w-6 bg-[var(--primary)]"
            />
            Coverage
          </p>
          <h2 className="max-w-[24ch] font-heading text-balance text-[clamp(28px,3.4vw,48px)] leading-[1.12] font-[750] tracking-[-.035em]">
            Residential Service Areas Overview
          </h2>
          <p className="max-w-[60ch] font-body text-[clamp(16px,1.25vw,18px)] leading-[1.6] font-normal text-[var(--foreground)]/80">
            Find electrical services in your city.
          </p>
        </div>

        {/* Register */}
        {items.length === 0 ? null : items.length === 1 ? (
          <ul
            className="mt-7 list-none rounded-[4px] border border-[var(--border)] bg-[var(--background)] p-0"
            style={{ margin: 0, marginTop: 28 }}
          >
            <li className="flex items-center gap-3.5 bg-[var(--surface-alt)] p-5 md:p-8">
              <span
                aria-hidden="true"
                className="inline-block h-[2px] w-3 shrink-0 bg-[var(--primary)]"
              />
              <span className="min-w-0 font-heading text-[clamp(24px,3.4vw,48px)] leading-[1.12] font-[750] tracking-[-.035em]">
                {lead.title}
              </span>
            </li>
          </ul>
        ) : (
          <ul
            className="mt-7 grid list-none grid-cols-1 gap-0 rounded-[4px] border border-[var(--border)] bg-[var(--background)] p-0 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]"
            style={{ margin: 0, marginTop: 28 }}
          >
            {/* Lead city anchors the left bay */}
            <li
              className="flex min-h-[68px] items-center border-t border-[var(--border)] bg-[var(--surface-alt)] p-5 first:border-t-0 md:min-h-0 md:row-span-4 md:border-t-0 md:p-8"
              style={{ gridRow: "span 4" }}
            >
              <ListingCard item={lead} className="min-w-0 w-full">
                {CITY_HREFS[lead.title] ? (
                  <Link
                    href={CITY_HREFS[lead.title]}
                    data-track-action="service_area_click"
                    data-track-label={`area_${lead.title.toLowerCase().replace(/[^a-z]+/g, "-").replace(/-$/, "")}`}
                    className="group flex min-h-[44px] items-center gap-3.5 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--background)]"
                  >
                    <span
                      aria-hidden="true"
                      className="inline-block h-[2px] w-3 shrink-0 bg-[var(--primary)]"
                    />
                    <ListingTitle
                      item={lead}
                      className="min-w-0 overflow-wrap-anywhere font-heading text-[clamp(24px,3.4vw,48px)] leading-[1.12] font-[750] tracking-[-.035em] underline decoration-[var(--primary)] decoration-1 underline-offset-4 group-hover:decoration-2"
                    />
                  </Link>
                ) : (
                  <span className="flex items-center gap-3.5">
                    <span
                      aria-hidden="true"
                      className="inline-block h-[2px] w-3 shrink-0 bg-[var(--primary)]"
                    />
                    <ListingTitle
                      item={lead}
                      className="min-w-0 font-heading text-[clamp(24px,3.4vw,48px)] leading-[1.12] font-[750] tracking-[-.035em]"
                    />
                  </span>
                )}
              </ListingCard>
            </li>

            {/* Remaining cities fill the right bay */}
            {rest.map((item, i) => (
              <li
                key={item.title ?? i}
                className="flex min-h-[52px] items-center border-t border-[var(--border)] px-5 py-3.5 md:min-h-[60px] md:border-t-0 md:border-l md:px-6 md:py-4"
                style={{ borderLeftWidth: undefined }}
              >
                <ListingCard item={item} className="min-w-0 w-full">
                  {CITY_HREFS[item.title] ? (
                    <Link
                      href={CITY_HREFS[item.title]}
                      data-track-action="service_area_click"
                      data-track-label={`area_${item.title.toLowerCase().replace(/[^a-z]+/g, "-").replace(/-$/, "")}`}
                      className="group flex min-h-[44px] items-center gap-3.5 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--background)]"
                    >
                      <span
                        aria-hidden="true"
                        className="inline-block h-[2px] w-3 shrink-0 bg-[var(--primary)]"
                      />
                      <ListingTitle
                        item={item}
                        className="min-w-0 font-body text-[clamp(16px,1.4vw,20px)] leading-[1.4] font-semibold underline decoration-[var(--primary)] decoration-1 underline-offset-4 group-hover:decoration-2"
                      />
                    </Link>
                  ) : (
                    <span className="flex items-center gap-3.5">
                      <span
                        aria-hidden="true"
                        className="inline-block h-[2px] w-3 shrink-0 bg-[var(--primary)]"
                      />
                      <ListingTitle
                        item={item}
                        className="min-w-0 font-body text-[clamp(16px,1.4vw,20px)] leading-[1.4] font-semibold"
                      />
                    </span>
                  )}
                </ListingCard>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

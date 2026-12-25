"use client";

import Link from "next/link";
import {
  useListing,
  ListingItems,
  ListingCard,
  ListingTitle,
} from "@/components/sections/listing-kit";

const DEEP_LINKS: Record<string, string> = {
  "Electrical panel upgrades": "/electrical-services/panel-upgrades",
  "EV charger installation": "/electrical-services/ev-charger-installation",
  "Recessed lighting": "/electrical-services/recessed-lighting",
  "Whole-home surge protection": "/electrical-services/whole-home-surge-protection",
  "Ceiling fan mounting": "/electrical-services/ceiling-fan-mounting",
  "Outlet and switch repair": "/electrical-services/outlet-and-switch-repair",
  "Emergency troubleshooting": "/emergency-electrical-repair",
};

const DESCRIPTIONS: Record<string, string> = {
  "Electrical panel upgrades": "Replace your home's electrical panel.",
  "EV charger installation": "Install a charger where you park.",
  "Recessed lighting": "Install lights that sit flush with the ceiling.",
  "Whole-home surge protection": "Add surge protection at the electrical panel.",
  "Ceiling fan mounting": "Mount a ceiling fan in your home.",
  "Outlet and switch repair": "Repair outlets and switches that aren't working properly.",
  "Emergency troubleshooting": "See the emergency electrical repair page.",
};

export default function ElectricalServicesServiceCatalog() {
  const listing = useListing("electrical-services");
  const items = listing.items;

  return (
    <section
      id="electrical-service-index"
      aria-labelledby="electrical-service-index-heading"
      className="w-full border-t border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)]"
      style={{ borderTop: "1px solid var(--border)" }}
    >
      <div className="mx-auto max-w-7xl px-6 py-[clamp(40px,3.33333vw,64px)] md:px-12">
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[312px_minmax(0,1fr)] lg:gap-10">
          {/* Left rail: eyebrow, heading, contact link */}
          <div>
            <p className="inline-flex items-center gap-3 font-sans text-[clamp(13px,1vw,14px)] font-semibold leading-[1.45] tracking-[.02em] text-[var(--foreground)]">
              <span
                aria-hidden="true"
                className="inline-block h-[2px] w-6 bg-[var(--accent)]"
              />
              Find the service you need
            </p>
            <h2
              id="electrical-service-index-heading"
              className="mt-3 font-heading text-[clamp(28px,3.4vw,48px)] font-[750] leading-[1.12] tracking-[-.035em] text-balance text-[var(--foreground)]"
            >
              Electrical Services Austin TX Overview
            </h2>
            <Link
              href="/contact"
              data-track-label="catalog_contact_brightline"
              className="mt-4 inline-flex min-h-[44px] items-center font-sans text-[clamp(13px,1vw,14px)] font-[650] leading-[1.45] tracking-[.02em] text-[var(--foreground)] underline decoration-1 underline-offset-4 hover:decoration-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--surface)]"
            >
              Contact Brightline
            </Link>
          </div>

          {/* Right: single ruled service register */}
          {items.length > 0 ? (
            <ListingItems
              listing={listing}
              className="grid list-none grid-cols-1 gap-px rounded-[4px] p-px md:grid-cols-2 md:[grid-auto-rows:1fr]"
            
            >
              {items.map((item, index) => {
                const title = item.title;
                const href = DEEP_LINKS[title];
                const description =
                  item.excerpt || DESCRIPTIONS[title] || "";
                const isFirst = index === 0;
                const isLastOdd =
                  items.length % 2 === 1 && index === items.length - 1;

                const cellClasses = `grid min-w-0 content-start gap-1.5 bg-[var(--surface-alt)] p-4 md:p-[18px_20px] md:min-h-[98px] ${
                  isFirst ? "pt-4 md:pt-4" : ""
                }`;

                const headingId = `service-tile-${index}`;

                if (href) {
                  return (
                    <li
                      key={title}
                      className={`min-w-0 ${isLastOdd ? "md:col-span-2" : ""}`}
                    >
                      <Link
                        href={href}
                        aria-labelledby={headingId}
                        data-track-action="service_click"
                        data-track-label={`service_${title
                          .toLowerCase()
                          .replace(/[^a-z0-9]+/g, "-")
                          .replace(/^-|-$/g, "")}`}
                        className={`${cellClasses} block hover:bg-[var(--background)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-[-2px]`}
                      >
                        <ListingCard item={item} className="contents">
                          <ListingTitle
                            item={item}
                            className="font-heading text-[clamp(20px,2vw,26px)] font-bold leading-[1.22] tracking-[-.02em] text-[var(--foreground)] underline decoration-1 underline-offset-4 group-hover:decoration-2"
                          />
                        </ListingCard>
                        <span
                          id={headingId}
                          className="sr-only"
                        >
                          {title}
                        </span>
                        {description ? (
                          <p className="max-w-[60ch] font-sans text-[clamp(16px,1.25vw,18px)] font-normal leading-[1.6] text-[var(--foreground)]">
                            {description}
                          </p>
                        ) : null}
                      </Link>
                    </li>
                  );
                }

                return (
                  <li
                    key={title}
                    className={`min-w-0 ${cellClasses} ${
                      isLastOdd ? "md:col-span-2" : ""
                    }`}
                  >
                    <ListingCard item={item} className="contents">
                      <ListingTitle
                        item={item}
                        className="font-heading text-[clamp(20px,2vw,26px)] font-bold leading-[1.22] tracking-[-.02em] text-[var(--foreground)]"
                      />
                    </ListingCard>
                    {description ? (
                      <p className="max-w-[60ch] font-sans text-[clamp(16px,1.25vw,18px)] font-normal leading-[1.6] text-[var(--foreground)]">
                        {description}
                      </p>
                    ) : null}
                  </li>
                );
              })}
            </ListingItems>
          ) : null}
        </div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";

export default function ServiceAreasClosingEstimate() {
  return (
    <section
      id="request-estimate"
      data-analytics-section="service-areas-closing-estimate"
      className="w-full border-t border-[var(--primary)] bg-[var(--background)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-10 md:px-12 md:py-[clamp(40px,3.33333vw,64px)]">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-12">
          <div className="min-w-0">
            <h2 className="font-heading text-balance text-[clamp(28px,3.4vw,48px)] leading-[1.12] font-[750] tracking-[-.035em] text-[var(--foreground)] max-w-[23ch]">
              Get an Electrical Estimate
            </h2>
            <p className="mt-[10px] max-w-[44ch] font-body text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[var(--foreground)]">
              Tell us what electrical work you need at home.
            </p>
          </div>

          <div className="flex flex-col gap-[10px] pt-6 md:flex-row md:flex-wrap md:justify-end md:gap-3 md:pt-0">
            <button
              type="button"
              data-open-quote="Electrical Estimate"
              data-track-label="closing_request_estimate"
              onClick={() => {
                window.dispatchEvent(
                  new CustomEvent("wlr:open-quote", {
                    detail: { mode: "quote", service: "Electrical Estimate" },
                  })
                );
              }}
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[4px] border border-[var(--primary)] bg-[var(--primary)] px-5 py-3 font-body text-[clamp(14px,1.1vw,16px)] leading-[1.4] font-bold text-[var(--primary-foreground)] transition-colors hover:bg-[var(--foreground)] hover:text-[var(--primary)] focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--background)] motion-reduce:transition-none md:w-auto"
            >
              Request an Estimate
            </button>
            <Link
              href="/contact"
              data-track-label="closing_contact_brightline"
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[4px] border border-[var(--primary)] bg-transparent px-5 py-3 font-body text-[clamp(14px,1.1vw,16px)] leading-[1.4] font-bold text-[var(--foreground)] underline decoration-1 underline-offset-4 transition-colors hover:bg-[var(--surface-alt)] hover:decoration-2 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--background)] motion-reduce:transition-none md:w-auto"
            >
              Contact Brightline
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";

export default function BlogCta() {
  const openQuote = () => {
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", {
        detail: { mode: "quote", service: "Electrical Estimate" },
      })
    );
  };

  return (
    <section
      id="electrical-estimate"
      aria-labelledby="electrical-estimate-heading"
      className="w-full bg-[#10171D] text-[#F5EFE6]"
      style={{ paddingBlock: "clamp(40px,3.33333vw,64px)" }}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-[1184px]">
          {/* 1px accent top rule at 45% opacity, spanning the inner wrapper */}
          <div
            aria-hidden="true"
            className="h-px w-full bg-[#c97a4a] opacity-45"
          />
          <div className="grid grid-cols-1 gap-5 pt-5 md:grid-cols-[minmax(0,1fr)_minmax(0,336px)] md:gap-x-10 md:items-end md:pt-7">
            {/* Copy column */}
            <div className="min-w-0">
              <h2
                id="electrical-estimate-heading"
                className="font-heading text-balance text-[clamp(28px,3.4vw,48px)] leading-[1.12] font-[750] tracking-[-.035em] max-w-[25ch]"
              >
                Request an Electrical Estimate
              </h2>
              <p className="mt-3 font-body text-[clamp(16px,1.25vw,18px)] leading-[1.6] font-normal max-w-[50ch] text-[#F5EFE6]/85">
                Tell us what electrical work you&rsquo;re planning.
              </p>
            </div>

            {/* Actions column */}
            <div className="flex min-w-0 flex-col gap-3 md:flex-row md:flex-wrap md:items-center md:justify-end">
              <button
                type="button"
                onClick={openQuote}
                data-open-quote="Electrical Estimate"
                data-track-label="blog_cta_request_estimate"
                className="inline-flex min-h-[48px] w-full items-center justify-center whitespace-nowrap rounded-[4px] border border-[#c97a4a] bg-[#c97a4a] px-4 py-2.5 font-body text-[clamp(14px,1.1vw,16px)] leading-[1.4] font-bold text-[var(--primary-foreground)] transition-colors duration-200 hover:bg-[#F5EFE6] hover:text-[#101820] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5EFE6] focus-visible:ring-offset-4 focus-visible:ring-offset-[#10171D] motion-reduce:transition-none md:w-auto"
              >
                Request an Estimate
              </button>
              <Link
                href="/contact"
                data-track-label="blog_cta_contact"
                className="inline-flex min-h-[48px] items-center justify-start font-body text-[clamp(14px,1.1vw,16px)] leading-[1.4] font-bold text-[#F5EFE6] underline underline-offset-4 hover:underline-[3px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5EFE6] focus-visible:ring-offset-4 focus-visible:ring-offset-[#10171D] motion-reduce:transition-none"
              >
                Contact Brightline
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

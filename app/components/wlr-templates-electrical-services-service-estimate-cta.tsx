"use client";

import Link from "next/link";

export default function WlrTemplatesElectricalServicesServiceEstimateCta() {
  const openQuote = () => {
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", {
        detail: { mode: "quote", service: "Panel Upgrades" },
      })
    );
  };

  return (
    <section
      aria-labelledby="panel-upgrade-estimate-heading"
      className="w-full border-t border-[#eaf0f5]/25 bg-[#101820] py-[clamp(40px,3.33333vw,64px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,408px)] lg:items-center lg:gap-8">
          <div className="min-w-0">
            <h2
              id="panel-upgrade-estimate-heading"
              className="max-w-[560px] text-balance font-[750] tracking-[-.035em] text-[#eaf0f5] text-[clamp(28px,3.4vw,48px)] leading-[1.12]"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Get an estimate for your panel upgrade
            </h2>
            <p className="mt-3 max-w-[48ch] font-normal text-[#eaf0f5]/80 text-[clamp(16px,1.25vw,18px)] leading-[1.6]">
              Tell us what you’d like to change about your electrical panel.
            </p>
          </div>

          <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:justify-end lg:justify-end">
            <button
              type="button"
              aria-haspopup="dialog"
              data-open-quote="Panel Upgrades"
              data-track-label="closing_request_estimate"
              onClick={openQuote}
              className="flex min-h-[48px] w-full items-center justify-center whitespace-nowrap rounded-[4px] border border-transparent bg-[#c97a4a] px-[18px] py-[10px] text-[clamp(13px,1vw,14px)] font-semibold leading-[1.45] tracking-[.02em] text-[var(--primary-foreground)] transition-colors hover:bg-[#eaf0f5] hover:text-[#101820] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c97a4a] focus-visible:ring-offset-4 focus-visible:ring-offset-[#101820] motion-reduce:transition-none sm:w-auto"
            >
              Request an Estimate
            </button>
            <Link
              href="/contact"
              data-track-label="closing_contact"
              className="flex min-h-[48px] w-full items-center justify-center whitespace-nowrap rounded-[4px] border border-[#eaf0f5]/45 px-[18px] py-[10px] text-[clamp(13px,1vw,14px)] font-semibold leading-[1.45] tracking-[.02em] text-[#eaf0f5] underline underline-offset-4 transition-colors hover:border-[#eaf0f5] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c97a4a] focus-visible:ring-offset-4 focus-visible:ring-offset-[#101820] motion-reduce:transition-none sm:w-auto"
            >
              Contact Brightline
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

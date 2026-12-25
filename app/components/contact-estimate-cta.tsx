"use client";

import { useCallback } from "react";

export default function ContactEstimateCta() {
  const openQuote = useCallback(() => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("wlr:open-quote", { detail: { mode: "quote" } })
      );
    }
  }, []);

  return (
    <section
      id="contact-estimate"
      data-analytics-section="contact-estimate-cta"
      className="w-full border-t border-[color-mix(in_srgb,var(--foreground)_22%,transparent)] bg-[var(--primary-foreground,#10181D)] py-[clamp(40px,3.33333vw,64px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-5 min-[768px]:grid-cols-[minmax(0,792fr)_minmax(0,344fr)] min-[768px]:items-center min-[768px]:gap-12">
          <div
            className="min-w-0 border-l-2 border-[var(--primary)] pl-[14px] min-[768px]:pl-6"
            style={{ boxSizing: "border-box" }}
          >
            <h2 className="m-0 max-w-[24ch] font-jakarta text-balance text-[clamp(28px,3.4vw,48px)] font-[750] leading-[1.12] tracking-[-.035em] text-[var(--foreground,#eaf0f5)]">
              What electrical work do you need?
            </h2>
            <p className="mt-[10px] max-w-[60ch] font-inter text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[var(--foreground,#eaf0f5)]">
              Include your city and a short description of the work.
            </p>
          </div>
          <div className="flex min-w-0 min-[768px]:justify-end">
            <button
              type="button"
              onClick={openQuote}
              data-open-quote="Electrical Estimate"
              data-track-label="contact_request_estimate"
              className="min-h-[48px] max-w-full rounded-[4px] border border-transparent bg-[var(--primary,#c97a4a)] px-5 py-2.5 font-inter text-[clamp(14px,1.1vw,16px)] font-bold leading-[1.4] text-[var(--primary-foreground,#101820)] transition-colors hover:bg-[var(--foreground,#eaf0f5)] hover:text-[var(--primary-foreground,#101820)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary,#c97a4a)] motion-reduce:transition-none"
            >
              Request an Estimate
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useRouter } from "next/navigation";

const FALLBACK = "/contact";

export default function WlrTemplatesLocalServicesCta() {
  const router = useRouter();

  function openQuote() {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("wlr:open-quote", {
          detail: { mode: "quote", service: "Panel Upgrades" },
        })
      );
      // If no modal listener is mounted, fall back to the contact route.
      window.setTimeout(() => {
        if (!window.document.querySelector("[data-quote-modal-open='true']")) {
          router.push(FALLBACK);
        }
      }, 250);
    } else {
      router.push(FALLBACK);
    }
  }

  return (
    <section
      id="estimate-cta"
      aria-labelledby="estimate-cta-heading"
      className="w-full border-t border-[#52616A] bg-[#10171C] text-[#F6F0E7]"
      style={{ paddingBlock: "clamp(40px,3.33333vw,64px)" }}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-[minmax(0,1fr)_max-content] md:items-center md:gap-14">
          <div
            className="min-w-0"
            style={{
              borderInlineStart: "1px solid var(--color-primary, #c97a4a)",
              paddingInlineStart: "14px",
            }}
          >
            <h2
              id="estimate-cta-heading"
              className="text-balance font-heading text-[clamp(28px,3.4vw,48px)] font-[750] leading-[1.12] tracking-[-.035em]"
              style={{ maxWidth: "24ch" }}
            >
              Planning a panel upgrade?
            </h2>
            <p
              className="mt-[10px] font-sans text-[clamp(16px,1.25vw,18px)] font-normal leading-[1.6] text-[#F6F0E7]"
              style={{ maxWidth: "48ch" }}
            >
              Tell Brightline about the panel and where it&rsquo;s located.
            </p>
          </div>

          <div className="md:pl-[6px]">
            <button
              type="button"
              onClick={openQuote}
              data-open-quote="Panel Upgrades"
              data-track-label="cta_request_estimate"
              className="inline-flex min-h-[48px] max-w-full items-center justify-center rounded-[4px] border border-transparent bg-[var(--color-primary,#c97a4a)] px-5 py-3 font-sans text-[clamp(14px,1.1vw,16px)] font-bold leading-[1.4] text-[var(--color-primary-foreground,#101820)] transition-colors duration-200 hover:bg-[var(--color-foreground,#F6F0E7)] hover:text-[var(--color-primary-foreground,#101820)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary,#c97a4a)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#10171C] motion-reduce:transition-none"
            >
              Request an Estimate
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

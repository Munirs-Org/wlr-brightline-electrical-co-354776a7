"use client";

export default function WlrTemplatesServiceAreasCta() {
  const openQuote = () => {
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", {
        detail: { mode: "quote", service: "Electrical Estimate" },
      })
    );
  };

  return (
    <section
      data-analytics-section="area-estimate-cta"
      className="w-full border-t border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-[clamp(40px,3.33333vw,64px)] md:px-12">
        <div className="grid min-w-0 grid-cols-1 items-center gap-[22px] md:grid-cols-[minmax(0,1fr)_auto] md:gap-12">
          <div
            className="min-w-0 border-l-2 border-[var(--color-primary)] pl-[14px] md:pl-[22px]"
            style={{ borderInlineStartWidth: "2px" }}
          >
            <h2 className="font-heading text-[clamp(28px,3.4vw,48px)] font-[750] leading-[1.12] tracking-[-.035em] text-balance max-w-[26ch]">
              Request an electrical estimate
            </h2>
            <p className="mt-[10px] max-w-[52ch] font-sans text-[clamp(16px,1.25vw,18px)] font-normal leading-[1.6]">
              Tell us about your project in Austin, TX.
            </p>
          </div>
          <button
            type="button"
            aria-haspopup="dialog"
            data-open-quote="Electrical Estimate"
            data-track-label="area_cta_request_estimate"
            onClick={openQuote}
            className="min-h-[48px] w-full whitespace-nowrap rounded-[4px] border border-[var(--color-primary)] bg-[var(--color-primary)] px-5 py-3 font-sans text-[clamp(14px,1.1vw,16px)] font-bold leading-[1.25] text-[var(--primary-foreground)] transition-colors duration-150 hover:border-[var(--color-foreground)] hover:bg-[var(--color-foreground)] hover:text-[var(--color-background)] focus-visible:ring-2 focus-visible:ring-[var(--color-foreground)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--color-background)] motion-reduce:transition-none md:w-auto"
          >
            Request an estimate
          </button>
        </div>
      </div>
    </section>
  );
}

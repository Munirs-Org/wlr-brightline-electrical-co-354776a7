"use client";

export default function AboutCta() {
  const openQuote = () => {
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", { detail: { mode: "quote" } })
    );
  };

  return (
    <section
      data-analytics-section="about-cta"
      aria-labelledby="about-cta-heading"
      className="w-full bg-[#0D171F] text-[#F5EFE5]"
    >
      <div className="mx-auto max-w-7xl border-t border-[#2c3b49] px-6 py-[clamp(40px,3.33333vw,64px)] md:px-12">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-[minmax(0,768fr)_minmax(0,368fr)] md:items-center md:gap-12">
          <div className="min-w-0">
            <h2
              id="about-cta-heading"
              className="font-heading text-balance text-[clamp(28px,3.4vw,48px)] leading-[1.12] font-[750] tracking-[-.035em] max-w-[640px]"
            >
              Need an electrical estimate?
            </h2>
            <p className="mt-[10px] max-w-[52ch] font-sans text-[clamp(16px,1.25vw,18px)] leading-[1.6] font-normal text-[#F5EFE5]/85">
              Tell us what electrical work you need.
            </p>
          </div>
          <div className="min-w-0 md:justify-self-end">
            <button
              type="button"
              onClick={openQuote}
              data-open-quote="Request an Estimate"
              data-track-label="about_request_estimate"
              className="inline-flex min-h-[48px] items-center justify-center rounded-[4px] border border-transparent bg-[var(--primary)] px-5 py-2.5 font-sans text-[clamp(14px,1vw,15px)] leading-[1.3] font-bold text-[var(--primary-foreground)] shadow-none transition-colors duration-200 hover:bg-[var(--foreground)] hover:text-[var(--primary)] focus-visible:ring-2 focus-visible:ring-[var(--foreground)] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0D171F] focus-visible:outline-none motion-reduce:transition-none"
            >
              Request an Estimate
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

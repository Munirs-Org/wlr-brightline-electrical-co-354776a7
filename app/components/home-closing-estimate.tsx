export default function HomeClosingEstimate() {
  return (
    <section
      data-analytics-section="home-estimate-cta"
      className="w-full border-t border-[#c97a4a] bg-[#0C151B] text-[#eaf0f5]"
    >
      <div className="mx-auto max-w-7xl px-6 py-[clamp(40px,3.33333vw,64px)] md:px-12">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_224px] lg:items-center lg:gap-16">
          <div className="min-w-0">
            <h2 className="font-heading max-w-[24ch] text-balance text-[clamp(28px,3.4vw,48px)] font-[750] leading-[1.12] tracking-[-.035em]">
              Tell us what electrical work you need
            </h2>
            <p className="font-body mt-3 max-w-[52ch] text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[#b9c5cf]">
              Describe the work when you request an estimate.
            </p>
          </div>
          <div className="lg:justify-self-end">
            <button
              type="button"
              data-open-quote="quote"
              data-track-label="closing_request_estimate"
              className="font-body inline-flex min-h-[48px] w-full items-center justify-center rounded-[4px] border border-transparent bg-[#c97a4a] px-[18px] py-3 text-center text-[clamp(14px,1.1vw,16px)] font-bold leading-[1.25] text-[var(--primary-foreground)] transition-colors duration-150 hover:border-[#eaf0f5] hover:bg-[#eaf0f5] hover:text-[#101820] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eaf0f5] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0C151B] motion-reduce:transition-none"
            >
              Request an Estimate
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

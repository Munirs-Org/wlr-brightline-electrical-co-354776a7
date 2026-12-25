"use client";

export default function ElectricalServicesEstimateCta() {
  const openQuote = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("wlr:open-quote", { detail: { mode: "quote", service: "Electrical Estimate" } })
      );
    }
  };

  return (
    <section
      aria-labelledby="electrical-services-estimate-cta-heading"
      className="w-full border-t border-[#2c3b49] bg-[#10191E] text-[#F7EFE5]"
    >
      <div className="mx-auto max-w-7xl px-6 py-[clamp(40px,3.33333vw,64px)] md:px-12">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_max-content] lg:items-center lg:gap-14">
          <div className="min-w-0 border-l-2 border-[#E6A278] pl-[14px] lg:pl-5">
            <h2
              id="electrical-services-estimate-cta-heading"
              className="font-heading text-[clamp(28px,3.4vw,48px)] font-[750] leading-[1.12] tracking-[-.035em] text-balance text-[#F7EFE5] max-w-[680px]"
            >
              Request an Electrical Estimate
            </h2>
            <p className="mt-[10px] max-w-[60ch] font-sans text-[clamp(16px,1.25vw,18px)] font-normal leading-[1.6] text-[#F7EFE5]/85">
              Tell us what you want to install, upgrade or repair.
            </p>
          </div>
          <div className="pl-[14px] lg:pl-0">
            <button
              type="button"
              aria-haspopup="dialog"
              data-open-quote="Electrical Estimate"
              data-track-label="electrical_services_request_estimate"
              onClick={openQuote}
              className="inline-flex min-h-[48px] items-center justify-center rounded-[4px] border border-transparent bg-[#E6A278] px-5 py-[10px] font-sans text-[clamp(14px,1.1vw,16px)] font-bold leading-[1.35] text-white shadow-none transition-colors hover:bg-[#F7EFE5] hover:text-[#10191E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6A278] focus-visible:ring-offset-4 focus-visible:ring-offset-[#10191E] motion-reduce:transition-none"
            >
              Request an Estimate
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

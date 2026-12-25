import { GeneratedImage_a53_service_areas__hero_1 } from "../../components/generated-assets";

export default function ServiceAreasHero() {
  return (
    <section
      data-analytics-section="hero"
      className="bg-[#1B282F] text-[#F7F1E8] pt-6 pb-[clamp(40px,3.33333vw,64px)]"
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-12">
        <div className="flex min-h-[calc(100svh-var(--site-header-height,72px))] flex-col justify-center pt-6 pb-[clamp(40px,3.33333vw,64px)]">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:items-center md:gap-16">
            {/* Copy column */}
            <div className="min-w-0">
              <div className="border-t border-[#697B82] pt-6 md:pt-6">
                <p className="flex items-center gap-3 font-body text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[.02em] text-[#F7F1E8]">
                  <span
                    aria-hidden="true"
                    className="inline-block h-[2px] w-6 bg-[#E3A17F]"
                  />
                  Brightline Electrical Co.
                </p>
                <h1 className="mt-[18px] max-w-[509px] font-heading text-balance text-[clamp(36px,5.2vw,72px)] leading-[1.04] font-extrabold tracking-[-.045em]">
                  Residential Service Areas
                </h1>
                <p className="mt-5 max-w-[34ch] font-body text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[#F7F1E8]/90">
                  Home electrical services in Austin and nearby cities.
                </p>
                <div className="mt-7">
                  <button
                    type="button"
                    data-open-quote="Residential Service Areas"
                    data-quote-mode="quote"
                    data-track-label="hero_request_estimate"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-[4px] border border-[#E3A17F] bg-[#E3A17F] px-5 py-3 font-body text-[clamp(14px,1.1vw,16px)] leading-[1.4] font-bold text-white transition-colors hover:bg-[#1B282F] hover:text-[#F7F1E8] focus-visible:ring-2 focus-visible:ring-[#F7F1E8] focus-visible:ring-offset-4 focus-visible:ring-offset-[#1B282F] motion-reduce:transition-none"
                  >
                    Request an Estimate
                  </button>
                </div>
              </div>
            </div>

            {/* Figure column */}
            <div className="min-w-0">
              <div className="overflow-hidden rounded-[4px]">
                <div className="aspect-[4/3] w-full md:aspect-[4/3]">
                  <GeneratedImage_a53_service_areas__hero_1 className="h-full w-full object-cover object-[50%_43%]" />
                </div>
              </div>
              <p className="mt-[10px] font-body text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[.02em] text-[#F7F1E8]/80">
                Illustrative photo
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

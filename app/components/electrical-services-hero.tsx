import { GeneratedImage_a53_services__hero_1 } from "../../components/generated-assets";

export default function ElectricalServicesHero() {
  return (
    <section
      data-analytics-section="hero"
      className="w-full bg-[#18242B] text-[#F7EFE5]"
      style={{ ["--rule" as string]: "color-mix(in srgb, #F7EFE5 24%, transparent)" }}
    >
      <div
        className="mx-auto w-full max-w-[1280px] box-border px-6 md:px-12"
        style={{ paddingTop: "24px", paddingBottom: "clamp(40px,3.33333vw,64px)" }}
      >
        <div
          className="grid grid-cols-1 gap-7 lg:grid-cols-[minmax(0,648fr)_minmax(0,496fr)] lg:gap-10 lg:items-center"
          style={{ minHeight: "calc(100svh - 80px)" }}
        >
          <div className="min-w-0 flex flex-col justify-center">
            <p className="flex items-center gap-3 font-sans text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[.02em] text-[#F7EFE5]">
              <span aria-hidden="true" className="inline-block h-[2px] w-6 flex-none bg-[#E6A278]" />
              Brightline Electrical Co.
            </p>
            <h1 className="mt-4 font-heading text-[clamp(36px,5.2vw,72px)] leading-[1.04] font-extrabold tracking-[-.045em] text-balance text-[#F7EFE5]">
              Electrical Services Austin TX: Electrical Services in Austin
            </h1>
            <p className="mt-5 font-sans text-[clamp(16px,1.25vw,18px)] leading-[1.6] font-normal max-w-[46ch] text-[#F7EFE5]">
              Electrical upgrades, installations and repairs for Austin homes.
            </p>
            <div className="mt-6">
              <button
                type="button"
                aria-haspopup="dialog"
                data-open-quote="Electrical Services"
                data-quote-mode="quote"
                data-track-label="hero_request_estimate"
                className="inline-flex min-h-[48px] items-center justify-center rounded-[4px] bg-[#E6A278] px-5 py-2.5 font-sans text-[clamp(14px,1.1vw,16px)] leading-[1.35] font-bold text-white transition-colors hover:bg-[#10191E] hover:text-[#F7EFE5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6A278] focus-visible:ring-offset-4 focus-visible:ring-offset-[#18242B] motion-reduce:transition-none"
              >
                Request an Estimate
              </button>
            </div>
          </div>
          <figure className="min-w-0">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[4px]">
              <GeneratedImage_a53_services__hero_1 className="h-full w-full object-cover" style={{ objectPosition: "50% 44%" }} />
            </div>
            <figcaption className="mt-2.5 border-t pt-2 font-sans text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[.02em] text-[#F7EFE5]" style={{ borderColor: "var(--rule)" }}>
              Recessed lighting in a living room. Illustrative photo.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

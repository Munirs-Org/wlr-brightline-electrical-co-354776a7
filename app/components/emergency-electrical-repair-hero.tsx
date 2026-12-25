import { GeneratedImage_a53_emergency_repair__hero_1 } from "../../components/generated-assets";

export default function EmergencyElectricalRepairHero() {
  return (
    <section
      aria-labelledby="emergency-hero-heading"
      data-analytics-section="hero"
      className="bg-[#172229] text-[#F8F1E7] pt-6 pb-[clamp(40px,3.33333vw,64px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="border-y border-[#61737D] py-6">
          <div className="grid min-w-0 grid-cols-1 gap-6 min-[1100px]:grid-cols-[minmax(0,680fr)_minmax(0,456fr)] min-[1100px]:items-center min-[1100px]:gap-12">
            {/* Copy column */}
            <div
              className="min-w-0"
              style={{ containerType: "inline-size" }}
            >
              <p className="flex items-center gap-2.5 font-sans text-[clamp(13px,1vw,14px)] font-semibold leading-[1.45] tracking-[.02em] text-[#F8F1E7]">
                <span
                  aria-hidden="true"
                  className="inline-block h-[2px] w-6 shrink-0 bg-[#EDA982]"
                />
                Brightline Electrical Co.
              </p>

              <h1
                id="emergency-hero-heading"
                className="mt-3 font-heading text-[clamp(36px,min(5.2vw,7.3cqw),72px)] font-extrabold leading-[1.04] tracking-[-.045em] text-balance text-[#F8F1E7]"
              >{"Emergency Electrical Repair Austin TX: Emergency Electrical Troubleshooting"}</h1>

              <p className="mt-[18px] max-w-[50ch] font-sans text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[#F8F1E7]">
                For urgent electrical issues, call Brightline.
              </p>

              <div className="mt-6">
                <a
                  href="tel:+15125550194"
                  data-track-label="phone_call"
                  className="inline-flex min-h-[52px] w-full items-center justify-center rounded-[4px] border border-[#EDA982] bg-[#EDA982] px-[18px] py-3 font-sans text-[clamp(15px,1.2vw,17px)] font-bold leading-[1.3] tabular-nums text-[#172229] hover:bg-[#F8F1E7] hover:text-[#172229] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F8F1E7] min-[1100px]:w-auto motion-reduce:transition-none"
                >
                  Call (512) 555-0194
                </a>
              </div>
            </div>

            {/* Figure column */}
            <figure className="min-w-0">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[4px]">
                <GeneratedImage_a53_emergency_repair__hero_1
                  className="h-full w-full object-cover object-[50%_46%]"
                  loading="eager"
                  decoding="sync"
                />
              </div>
              <figcaption className="mt-2 font-sans text-[clamp(13px,1vw,14px)] font-semibold leading-[1.45] text-[#F8F1E7]">
                Illustrative photo
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

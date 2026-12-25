import { GeneratedImage_a53_contact__hero_1 } from "../../components/generated-assets";

export default function ContactHero() {
  return (
    <section
      data-analytics-section="hero"
      className="relative isolate w-full overflow-hidden bg-[#25343D] text-[#F5EEE5]"
      style={{ paddingBlock: "clamp(40px,3.33333vw,64px)" }}
    >
      {/* Hero background layer: recessed-room photograph */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <GeneratedImage_a53_contact__hero_1 />
        {/* Directional edge gradient: solid slate on the left fading out partway across, keeping the lit room clear on the right */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #25343D 0%, #25343D 34%, rgba(37,52,61,0.86) 48%, rgba(37,52,61,0.35) 68%, rgba(37,52,61,0) 88%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-24"
          style={{
            background:
              "linear-gradient(180deg, rgba(37,52,61,0) 0%, rgba(37,52,61,0.55) 100%)",
          }}
        />
      </div>

      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-12">
        <div className="flex min-h-[calc(100svh-var(--site-header-height,72px))] flex-col justify-center">
          <div className="max-w-[488px] min-w-0">
            <h1 className="font-jakarta text-balance text-[clamp(36px,5.2vw,72px)] leading-[1.04] font-extrabold tracking-[-.045em]">
              <span className="text-[#EDAB83]">Contact</span> Brightline
              Electrical Co.
            </h1>

            {/* 24x2px accent rule */}
            <div
              aria-hidden="true"
              className="h-[2px] w-6 bg-[#EDAB83]"
              style={{ marginBlock: "24px" }}
            />

            <p className="font-inter text-[clamp(16px,1.25vw,18px)] leading-[1.6] max-w-[36ch] text-[#F5EEE5]">
              Tell us what electrical work you need.
            </p>

            <div className="mt-6">
              <button
                type="button"
                data-open-quote="Electrical Estimate"
                data-quote-mode="quote"
                data-track-label="hero_request_estimate"
                className="inline-flex min-h-[48px] items-center justify-center rounded-[4px] border border-transparent bg-[#DF9C76] px-5 py-2.5 font-inter text-[clamp(14px,1.1vw,16px)] leading-[1.4] font-bold text-white transition-colors duration-200 hover:border-[#DF9C76] hover:bg-[#F5EEE5] hover:text-[#25343D] focus-visible:ring-2 focus-visible:ring-[#F5EEE5] focus-visible:ring-offset-4 focus-visible:ring-offset-[#25343D] focus-visible:outline-none motion-reduce:transition-none"
              >
                Request an Estimate
              </button>
            </div>
          </div>
        </div>

        {/* Caption aligned to the photo edge */}
        <p className="mt-4 font-inter text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[.02em] text-[#F5EEE5]/80">
          Recessed lighting · Illustrative photo
        </p>
      </div>
    </section>
  );
}

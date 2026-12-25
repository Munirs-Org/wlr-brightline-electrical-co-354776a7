import Link from "next/link";
import { GeneratedImage_a53_home__hero_1 } from "../../components/generated-assets";

export default function HomeHero() {
  return (
    <section
      data-analytics-section="hero"
      aria-labelledby="home-hero-heading"
      className="bg-[#17242C] text-[#F5EEE5]"
      style={{ paddingTop: "clamp(40px,3.33333vw,64px)", paddingBottom: "clamp(40px,3.33333vw,64px)" }}
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-12 lg:pt-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,41fr)_minmax(0,59fr)] lg:items-center lg:gap-16">
          {/* Copy column */}
          <div className="min-w-0">
            <p className="flex items-center gap-3 font-body text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[.02em] text-[#F5EEE5]">
              <span aria-hidden="true" className="inline-block h-[2px] w-6 bg-[#E6A47F]" />
              Brightline Electrical Co.
            </p>
            <h1
              id="home-hero-heading"
              className="mt-[14px] font-heading text-balance text-[clamp(36px,5.2vw,72px)] leading-[1.04] font-extrabold tracking-[-.045em] text-[#F5EEE5]"
            >
              Residential in Austin
            </h1>
            <p className="mt-5 max-w-[36ch] font-body text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[#F5EEE5]/90">
              Electrical work for Austin-area homes, from panel upgrades and EV chargers to lighting and outlet repairs.
            </p>
            <div className="mt-7">
              <button
                type="button"
                data-open-quote="Residential Electrical Work"
                data-quote-mode="quote"
                data-track-label="hero_request_estimate"
                className="inline-flex min-h-[48px] items-center rounded-[4px] bg-[#E6A47F] px-[18px] font-body text-[clamp(14px,1.1vw,16px)] leading-[1.25] font-bold text-white transition-colors hover:bg-[#0C151B] hover:text-[#F5EEE5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5EEE5] motion-reduce:transition-none"
              >
                Request an Estimate
              </button>
              <noscript>
                <Link
                  href="/contact"
                  className="ml-4 inline-flex min-h-[48px] items-center font-body text-[clamp(14px,1.1vw,16px)] font-bold text-[#E6A47F] underline hover:underline"
                >
                  Request an Estimate
                </Link>
              </noscript>
            </div>
          </div>

          {/* Image column */}
          <div className="min-w-0">
            <div className="aspect-[16/9] w-full overflow-hidden rounded-[4px] lg:aspect-[4/3]">
              <GeneratedImage_a53_home__hero_1 className="block h-full w-full object-cover object-[50%_43%] lg:object-[50%_46%]" />
            </div>
            <p className="mt-[10px] font-body text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[.02em] text-[#F5EEE5]/80">
              Illustrative photo: recessed lighting in a kitchen.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

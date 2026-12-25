import Link from "next/link";
import { GeneratedImage_a53_about__hero_1 } from "../../components/generated-assets";

export default function AboutHero() {
  return (
    <section
      id="about-opening"
      aria-labelledby="about-hero-heading"
      data-analytics-section="hero"
      className="bg-[#151F27] text-[#F5EFE5] pt-6 pb-[clamp(40px,3.33333vw,64px)]"
    >
      <div
        className="mx-auto flex min-h-[calc(100svh-var(--site-header-height,0px))] w-full max-w-7xl flex-col justify-center px-6 md:px-12"
        style={{ paddingInline: "clamp(24px,3.33vw,48px)" }}
      >
        <div className="grid grid-cols-1 gap-7 md:grid-cols-[minmax(0,464fr)_minmax(0,672fr)] md:items-center md:gap-12">
          {/* Copy column */}
          <div className="min-w-0">
            <p className="flex items-center gap-[10px] font-sans text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[.02em] text-[#D0D9DA]">
              <span aria-hidden="true" className="inline-block h-[2px] w-6 bg-[#DD956F]" />
              Austin, TX
            </p>
            <h1
              id="about-hero-heading"
              className="mt-4 max-w-[464px] font-heading text-balance text-[clamp(36px,5.2vw,72px)] leading-[1.04] font-extrabold tracking-[-.045em]"
            >
              About <span className="text-[#DD956F]">Brightline</span> Electrical Co.
            </h1>
            <p className="mt-5 max-w-[37ch] font-sans text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[#D0D9DA]">
              Electrical upgrades, installations, and repairs in Austin and nearby cities.
            </p>
            <div className="mt-6">
              <button
                type="button"
                data-open-quote="Electrical Estimate"
                data-quote-mode="quote"
                data-track-label="hero_request_estimate"
                className="inline-flex min-h-[48px] items-center rounded-[4px] bg-[#DD956F] px-[18px] font-sans text-[clamp(14px,1vw,15px)] leading-[1.3] font-bold text-white transition-colors hover:bg-[#0D171F] hover:text-[#F5EFE5] focus-visible:ring-2 focus-visible:ring-[#DD956F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#151F27] focus-visible:outline-none motion-reduce:transition-none"
              >
                Request an Estimate
              </button>
            </div>
            <p className="mt-4 font-sans text-[clamp(13px,1vw,14px)] leading-[1.45] text-[#D0D9DA]">
              Prefer to talk it through?{" "}
              <Link
                href="/contact"
                className="underline underline-offset-4 hover:underline-[2px] focus-visible:ring-2 focus-visible:ring-[#DD956F] focus-visible:outline-none"
              >
                Contact Brightline
              </Link>
            </p>
          </div>

          {/* Figure column */}
          <figure className="min-w-0">
            <div className="aspect-[16/9] w-full overflow-hidden rounded-[4px] md:aspect-[4/3]">
              <GeneratedImage_a53_about__hero_1 className="h-full w-full object-cover object-[50%_40%] md:object-[50%_42%]" />
            </div>
            <div aria-hidden="true" className="mt-[10px] h-px w-full bg-[#586872]" />
            <figcaption className="mt-2 font-sans text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[.02em] text-[#D0D9DA]">
              Recessed lighting · Illustrative photo
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

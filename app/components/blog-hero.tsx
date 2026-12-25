import { GeneratedImage_a53_blog__hero_1 } from "../../components/generated-assets";

export default function BlogHero() {
  return (
    <section
      data-analytics-section="hero"
      id="residential-blog-opening"
      aria-labelledby="blog-hero-heading"
      className="bg-background pt-6 pb-[clamp(40px,3.33333vw,64px)]"
      style={{
        minHeight: "max(0px, calc(100svh - var(--site-header-height, 72px)))",
      }}
    >
      <div className="mx-auto flex max-w-7xl flex-col justify-center px-6 md:px-12">
        <div className="grid grid-cols-1 gap-y-4 md:grid-cols-[minmax(0,416px)_minmax(0,1fr)] md:grid-rows-[auto_auto] md:gap-x-8 md:gap-y-2">
          {/* Copy bay */}
          <div
            className="flex min-w-0 flex-col justify-center rounded-[4px] border p-5 md:row-start-1 md:p-9"
            style={{
              borderColor:
                "color-mix(in srgb, var(--foreground) 25%, transparent)",
            }}
          >
            <p className="flex items-center gap-2.5 font-body text-[clamp(13px,1vw,14px)] font-semibold leading-[1.45] tracking-[.02em] text-foreground">
              <span
                aria-hidden="true"
                className="inline-block h-[2px] w-6 shrink-0 bg-accent"
              />
              Electrical project guides
            </p>
            <h1
              id="blog-hero-heading"
              className="mt-4 font-heading text-balance text-[clamp(36px,5.2vw,72px)] font-extrabold leading-[1.04] tracking-[-.045em] text-foreground md:max-w-full max-w-[12ch]"
            >
              Residential Blog
            </h1>
            <p className="mt-5 max-w-[32ch] font-body text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-foreground/90">
              Planning an electrical project? Start with these guides.
            </p>
            <div className="mt-6">
              <button
                type="button"
                data-open-quote="Residential electrical estimate"
                data-quote-mode="quote"
                data-track-label="hero_request_estimate"
                className="inline-flex min-h-[48px] items-center justify-center rounded-[4px] bg-primary px-[18px] py-3 text-left font-body text-[clamp(14px,1.1vw,16px)] font-bold leading-[1.4] text-primary-foreground transition-colors hover:bg-foreground hover:text-background hover:ring-1 hover:ring-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none"
              >
                Request an Estimate
              </button>
            </div>
          </div>

          {/* Photo frame */}
          <div className="min-w-0 md:row-start-1">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[4px] md:aspect-[4/3]">
              <GeneratedImage_a53_blog__hero_1 className="h-full w-full object-cover" />
            </div>
          </div>

          {/* Caption row */}
          <div className="min-w-0 md:col-start-2 md:row-start-2 md:mt-2">
            <p className="font-body text-[clamp(13px,1vw,14px)] font-semibold leading-[1.45] tracking-[.02em] text-foreground/80">
              A stairwell landing lit by warm recessed lighting, installed by
              Brightline Electrical Co.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

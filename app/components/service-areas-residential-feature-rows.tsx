import Link from "next/link";
import GeneratedImage from "../../components/generated-assets";

const items = [
  {
    title: "Charging and Panel Upgrades",
    text: "EV charger installation, electrical panel upgrades and whole-home surge protection.",
    alt: "Level 2 EV charger mounted on a garage wall beside a modern electrical panel",
    position: "51% 50%",
  },
  {
    title: "Lighting, Fans and Repairs",
    text: "Recessed lighting, ceiling fan mounting, and outlet and switch repair.",
    alt: "Close view of a flush switch plate on a warm interior wall",
    position: "50% 48%",
  },
];

export default function ServiceAreasResidentialFeatureRows() {
  return (
    <section
      id="home-electrical-work"
      aria-labelledby="home-electrical-work-heading"
      className="bg-background py-[clamp(40px,3.33333vw,64px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="flex items-center gap-3 font-body text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[.02em] text-foreground/80">
          <span aria-hidden="true" className="inline-block h-[2px] w-6 bg-primary" />
          Electrical services
        </p>
        <h2
          id="home-electrical-work-heading"
          className="mt-3 max-w-[24ch] font-heading text-balance text-[clamp(28px,3.4vw,48px)] leading-[1.12] font-[750] tracking-[-.035em] text-foreground"
        >
          Electrical Work for Your Home
        </h2>

        <div className="mt-7">
          {items.map((item, index) => (
            <div key={item.title}>
              {index > 0 && (
                <hr className="my-8 border-0 border-t border-border" aria-hidden="true" />
              )}
              <div
                className={`grid min-w-0 grid-cols-1 items-center gap-5 md:gap-[72px] ${
                  index % 2 === 0
                    ? "md:grid-cols-[minmax(0,624px)_minmax(0,1fr)]"
                    : "md:grid-cols-[minmax(0,1fr)_minmax(0,624px)]"
                }`}
              >
                <div className="min-w-0">
                  <div className="border-t border-border pt-5 md:pt-5">
                    <h3 className="max-w-[22ch] font-heading text-[clamp(20px,2vw,26px)] leading-[1.22] font-bold tracking-[-.02em] text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-[39ch] font-body text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-foreground/80">
                      {item.text}
                    </p>
                    {index === 1 && (
                      <Link
                        href="/electrical-services"
                        data-track-label="service_electrical-services"
                        className="mt-5 inline-flex min-h-[44px] items-center font-body text-[clamp(14px,1.1vw,16px)] leading-[1.4] font-bold text-primary underline decoration-1 underline-offset-4 hover:decoration-2 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background motion-reduce:transition-none"
                      >
                        View Electrical Services
                      </Link>
                    )}
                  </div>
                </div>
                <figure
                  className={`min-w-0 ${index % 2 === 1 ? "md:order-first" : ""}`}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-[4px]">
                    <GeneratedImage
                      alt={item.alt}
                      loading="eager"
                      decoding="sync"
                      className="h-full w-full object-cover"
                      style={{ objectPosition: item.position }}
                    />
                  </div>
                  <figcaption className="mt-2.5 font-body text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[.02em] text-foreground/70">
                    Illustrative photo
                  </figcaption>
                </figure>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

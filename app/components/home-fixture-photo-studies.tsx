import Link from "next/link";
import { GeneratedImage_a53_home_fixture_photo_studies } from "../../components/generated-assets";

type Feature = {
  title: string;
  text: string;
  href?: string;
  caption: string;
  position: string;
};

const features: Feature[] = [
  {
    title: "EV charger installation",
    text: "A wall-mounted charger beside the parking space.",
    href: "/electrical-services/ev-charger-installation",
    caption: "Illustrative photo: a charger in a residential garage.",
    position: "54% 49%",
  },
  {
    title: "Electrical panel upgrades",
    text: "A closed panel with its cover flush against the wall.",
    caption: "Illustrative photo: a closed electrical panel.",
    position: "50% 50%",
  },
];

export default function HomeFixturePhotoStudies() {
  return (
    <section
      id="home-fixture-studies"
      aria-labelledby="home-fixture-studies-heading"
      className="bg-background py-[clamp(40px,3.33333vw,64px)]"
    >
      <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
        <p className="flex items-center gap-3 font-body text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[.02em] text-foreground/80">
          <span aria-hidden="true" className="inline-block h-[2px] w-6 bg-primary" />
          Two residential fixtures
        </p>
        <h2
          id="home-fixture-studies-heading"
          className="mt-3 max-w-[22ch] font-heading text-balance text-[clamp(28px,3.4vw,48px)] leading-[1.12] font-[750] tracking-[-.035em] text-foreground"
        >
          Garage chargers and electrical panels
        </h2>

        <div className="mt-8 lg:mt-8">
          {features.map((feature, index) => {
            const figureFirst = index === 0;
            return (
              <div key={feature.title}>
                {index > 0 ? (
                  <hr className="my-6 border-t border-border lg:my-8" aria-hidden="true" />
                ) : null}
                <div
                  className={`grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,640px)_minmax(0,1fr)] lg:gap-16 ${
                    figureFirst ? "" : "lg:grid-cols-[minmax(0,1fr)_minmax(0,640px)]"
                  }`}
                >
                  <figure
                    className={`min-w-0 ${figureFirst ? "lg:order-1" : "lg:order-2"}`}
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-[4px] lg:aspect-[640/480]">
                      <GeneratedImage_a53_home_fixture_photo_studies
                        className="h-full w-full object-cover"
                        style={{ objectPosition: feature.position }}
                      />
                    </div>
                    <figcaption className="mt-[10px] max-w-[60ch] font-body text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold text-foreground/70">
                      {feature.caption}
                    </figcaption>
                  </figure>

                  <div
                    className={`flex min-w-0 flex-col justify-center ${
                      figureFirst ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="w-full border-t border-border pt-4">
                      <h3 className="w-full font-heading text-[clamp(20px,2vw,26px)] leading-[1.22] font-bold tracking-[-.02em] text-foreground">
                        {feature.href ? (
                          <Link
                            href={feature.href}
                            data-track-action="service_click"
                            data-track-label="service_ev-charger-installation"
                            className="underline decoration-primary/60 underline-offset-4 hover:decoration-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                          >
                            {feature.title}
                          </Link>
                        ) : (
                          feature.title
                        )}
                      </h3>
                      <p className="mt-[10px] max-w-[34ch] font-body text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-foreground/80">
                        {feature.text}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

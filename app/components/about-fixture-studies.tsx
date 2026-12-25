import { GeneratedImage_a53_about_fixture_studies_2 } from "../../components/generated-assets";

const studies = [
  {
    title: "EV charger installation",
    text: "Brightline installs EV chargers.",
    href: "/electrical-services/ev-charger-installation",
    caption: "Garage EV charger · Illustrative photo",
    objectPosition: "60% 50%",
    alt: "Eye-level view of a residential garage wall with an installed EV charger and its cable loop, partial car at left in soft daylight",
  },
  {
    title: "Outlet and switch repair",
    text: "Brightline repairs outlets and switches.",
    href: undefined,
    caption: "Flush switch plate · Illustrative photo",
    objectPosition: "50% 50%",
    alt: "Tight detail of a flush-mounted light switch plate on an interior wall",
  },
];

export default function AboutFixtureStudies() {
  return (
    <section
      id="fixture-studies"
      aria-labelledby="fixture-studies-heading"
      className="bg-background text-foreground py-[clamp(40px,3.33333vw,64px)]"
    >
      <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-[1184px]">
          {/* Section intro */}
          <p className="inline-flex items-center gap-[10px] font-sans text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[.02em] text-foreground/80">
            <span
              aria-hidden="true"
              className="inline-block h-[2px] w-6 bg-primary"
            />
            Installations and repairs
          </p>
          <h2
            id="fixture-studies-heading"
            className="mt-[10px] max-w-[680px] font-heading text-balance text-[clamp(28px,3.4vw,48px)] leading-[1.12] font-[750] tracking-[-.035em]"
          >
            A closer look at the fixtures
          </h2>

          {/* Editorial studies */}
          <ol className="mt-6 list-none md:mt-7">
            {studies.map((study, index) => {
              const even = index % 2 === 1;
              const figure = (
                <figure className="m-0 min-w-0">
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-[4px] md:aspect-[608/456]">
                    <GeneratedImage_a53_about_fixture_studies_2
                      className="h-full w-full object-cover"
                      style={{ objectPosition: study.objectPosition }}
                      alt={study.alt}
                      loading="eager"
                      decoding="sync"
                    />
                  </div>
                  <figcaption className="mt-[10px] font-sans text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[.02em] text-foreground/60">
                    {study.caption}
                  </figcaption>
                </figure>
              );
              const copy = (
                <div className="min-w-0 md:self-center">
                  <span
                    aria-hidden="true"
                    className="mb-[14px] block h-[2px] w-6 bg-primary"
                  />
                  <h3 className="font-heading text-balance text-[clamp(20px,2vw,26px)] leading-[1.22] font-bold tracking-[-.02em]">
                    {study.href ? (
                      <a
                        href={study.href}
                        className="underline decoration-1 underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                      >
                        {study.title}
                      </a>
                    ) : (
                      study.title
                    )}
                  </h3>
                  <p className="mt-[10px] max-w-[34ch] font-sans text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-foreground/80">
                    {study.text}
                  </p>
                </div>
              );

              return (
                <li key={study.title}>
                  <div
                    className={
                      even
                        ? "grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,512fr)_minmax(0,608fr)] md:items-center md:gap-16"
                        : "grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,608fr)_minmax(0,512fr)] md:items-center md:gap-16"
                    }
                  >
                    {/* Copy first in DOM; visual order flips on desktop */}
                    <div className={even ? "md:order-1" : "md:order-2"}>
                      {copy}
                    </div>
                    <div className={even ? "md:order-2" : "md:order-1"}>
                      {figure}
                    </div>
                  </div>
                  {index < studies.length - 1 ? (
                    <div
                      aria-hidden="true"
                      className="my-6 h-px w-full bg-border md:my-8"
                    />
                  ) : null}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

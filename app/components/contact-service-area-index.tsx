import Link from "next/link";
import GeneratedImageSwitchDetail from "../../components/generated-assets";

const AREAS = [
  { title: "Austin, TX", href: "/service-areas/austin-tx" },
  { title: "Round Rock, TX", href: "/service-areas/round-rock-tx" },
  { title: "Cedar Park, TX", href: "/service-areas/cedar-park-tx" },
  { title: "Georgetown, TX", href: "/service-areas/georgetown-tx" },
  { title: "Pflugerville, TX", href: "/service-areas/pflugerville-tx" },
];

export default function ContactServiceAreaIndex() {
  return (
    <section
      id="contact-service-area"
      data-analytics-section="contact_service_area"
      className="bg-[var(--surface-alt)] text-[var(--foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-[clamp(40px,3.33333vw,64px)] md:px-12">
        <div className="grid grid-cols-1 gap-6 min-[1100px]:grid-cols-[minmax(0,800fr)_minmax(0,336fr)] min-[1100px]:items-start min-[1100px]:gap-12">
          {/* Directory */}
          <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-[280px_minmax(0,1fr)] md:gap-8">
            <div>
              <span
                aria-hidden="true"
                className="mb-[14px] block h-[2px] w-6 bg-[var(--primary)]"
              />
              <h2 className="font-jakarta max-w-[280px] text-balance text-[clamp(28px,3.4vw,48px)] font-[750] leading-[1.12] tracking-[-.035em]">
                Check your service area
              </h2>
              <Link
                href="/service-areas"
                data-track-label="area_view_service_areas"
                className="mt-4 inline-flex min-h-[44px] items-center font-inter text-[clamp(14px,1.1vw,16px)] font-bold leading-[1.45] text-white underline decoration-1 underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--foreground)]"
              >
                View service areas
              </Link>
            </div>

            <ul
              className="m-0 grid list-none grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-x-4 gap-y-0 p-0 md:gap-x-5"
              data-track-action="service_area_click"
            >
              {AREAS.map((area) => (
                <li
                  key={area.href}
                  className="flex min-h-[60px] items-center border-t px-0 py-[10px] md:min-h-[60px]"
                  style={{
                    borderTop:
                      "1px solid color-mix(in srgb, var(--foreground) 24%, transparent)",
                  }}
                >
                  <Link
                    href={area.href}
                    data-track-label={`area_${area.title
                      .toLowerCase()
                      .replace(/[^a-z]+/g, "-")
                      .replace(/-tx$/, "")}`}
                    className="min-w-0 font-inter text-[clamp(16px,1.25vw,18px)] font-semibold leading-[1.6] text-white underline decoration-1 underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--foreground)]"
                  >
                    {area.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Detail figure */}
          <figure className="m-0 min-w-0">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[4px] md:w-[336px]">
              <GeneratedImageSwitchDetail
                slot="contact-switch-detail"
                alt="Close-up of a flush wall switch plate in a finished room"
                className="h-full w-full object-cover"
                objectPosition="50% 50%"
                loading="eager"
                decoding="sync"
              />
            </div>
            <figcaption className="mt-[10px] font-inter text-[clamp(13px,1vw,14px)] font-semibold leading-[1.45] tracking-[.02em] text-[var(--foreground)]">
              Wall switch · Illustrative photo
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

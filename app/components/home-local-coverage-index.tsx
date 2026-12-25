import Link from "next/link";

const areas = [
  { title: "Austin, TX", href: "/service-areas/austin-tx" },
  { title: "Round Rock, TX", href: "/service-areas/round-rock-tx" },
  { title: "Cedar Park, TX", href: "/service-areas/cedar-park-tx" },
  { title: "Georgetown, TX", href: "/service-areas/georgetown-tx" },
  { title: "Pflugerville, TX", href: "/service-areas/pflugerville-tx" },
];

export default function HomeLocalCoverageIndex() {
  return (
    <section
      id="home-coverage-index"
      aria-labelledby="home-coverage-index-heading"
      className="border-b border-[#2c3b49] bg-[#101820] py-[clamp(40px,3.33333vw,64px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-[1184px]">
          {/* Heading rail */}
          <div className="grid grid-cols-1 items-end gap-2 pb-4 md:grid-cols-[minmax(0,1fr)_max-content] md:gap-6 md:pb-5">
            <div>
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="inline-block h-[2px] w-6 bg-[#c97a4a]" />
                <p className="font-body text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[.02em] text-[#b9c5cf]">
                  Service areas
                </p>
              </div>
              <h2
                id="home-coverage-index-heading"
                className="mt-3 max-w-[24ch] font-heading text-balance text-[clamp(28px,3.4vw,48px)] leading-[1.12] font-[750] tracking-[-.035em] text-[#eaf0f5]"
              >
                Where Brightline works
              </h2>
            </div>
            <Link
              href="/service-areas"
              data-track-label="coverage_view_service_areas"
              className="inline-flex min-h-[44px] items-center self-start font-body text-[clamp(14px,1.1vw,16px)] leading-[1.4] font-bold text-[#c97a4a] underline decoration-1 underline-offset-[3px] transition-colors hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c97a4a] md:self-auto"
            >
              View Service Areas
            </Link>
          </div>

          {/* Continuous coverage strip */}
          <ul
            className="mt-4 grid grid-cols-2 gap-px overflow-visible rounded-[4px] bg-[#425560] p-px md:mt-0 md:grid-cols-[repeat(auto-fit,minmax(min(100%,212px),1fr))]"
          >
            {areas.map((area, i) => (
              <li
                key={area.title}
                className={`min-w-0 ${i === 0 ? "col-span-2 md:col-span-1" : ""} ${
                  i === areas.length - 1 && areas.length % 2 === 0 ? "" : ""
                }`}
              >
                <Link
                  href={area.href}
                  data-track-action="service_area_click"
                  data-track-label={`area_${area.title.toLowerCase().replace(/[^a-z]+/g, "-").replace(/-$/, "")}`}
                  className={`flex h-full min-h-[56px] w-full items-center px-3 py-3 font-body text-[clamp(16px,1.25vw,18px)] leading-[1.35] font-semibold underline decoration-1 underline-offset-[3px] transition-colors hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#c97a4a] md:min-h-[72px] md:px-4 ${
                    i === 0
                      ? "bg-[#202d39] text-[#c97a4a]"
                      : "bg-[#18222c] text-[#eaf0f5]"
                  }`}
                >
                  <span className="w-full min-w-0">{area.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";

const cities = [
  { title: "Austin, TX", href: "/service-areas/austin-tx" },
  { title: "Round Rock, TX", href: "/service-areas/round-rock-tx" },
  { title: "Cedar Park, TX", href: "/service-areas/cedar-park-tx" },
  { title: "Georgetown, TX", href: "/service-areas/georgetown-tx" },
  { title: "Pflugerville, TX", href: "/service-areas/pflugerville-tx" },
];

export default function AboutServiceAreas() {
  return (
    <section
      id="where-we-work"
      aria-labelledby="where-we-work-heading"
      className="bg-[var(--color-surface-alt)] text-[var(--color-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-[clamp(40px,3.33333vw,64px)] md:px-12">
        <div className="md:grid md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-x-8">
          <div className="max-w-[720px]">
            <p className="flex items-center gap-[10px] font-sans text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[.02em] text-[var(--color-foreground)]">
              <span
                aria-hidden="true"
                className="inline-block h-[2px] w-6 bg-[var(--color-primary)]"
              />
              Service areas
            </p>
            <h2
              id="where-we-work-heading"
              className="mt-[10px] font-heading text-balance text-[clamp(28px,3.4vw,48px)] leading-[1.12] font-[750] tracking-[-.035em]"
            >
              Where we work
            </h2>
          </div>
          <Link
            href="/service-areas"
            data-track-label="area_view_service_areas"
            className="mt-6 inline-flex h-11 w-fit items-center font-sans text-[clamp(14px,1vw,15px)] leading-[1.4] font-[650] text-[var(--color-foreground)] underline decoration-1 underline-offset-4 hover:decoration-2 focus-visible:ring-2 focus-visible:ring-[var(--color-foreground)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--color-surface-alt)] focus-visible:outline-none md:order-none md:mt-0"
          >
            View service areas
          </Link>
        </div>

        <ul
          className="mt-6 grid list-none grid-cols-1 p-0 md:mt-6 md:grid-cols-[repeat(5,minmax(0,1fr))] md:border-y md:border-[#586872]"
          style={{ marginInline: 0 }}
        >
          {cities.map((city, index) => (
            <li
              key={city.href}
              className="flex min-h-[44px] items-center border-b border-[#586872] px-3 py-3 font-sans text-[clamp(16px,1.25vw,18px)] leading-[1.6] font-semibold text-[var(--color-foreground)] last:border-b-0 md:min-h-[64px] md:border-b-0 md:px-4 md:py-3"
              style={
                index > 0
                  ? ({ borderInlineStart: "1px solid #586872" } as React.CSSProperties)
                  : undefined
              }
            >
              <span className="min-w-0">{city.title}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

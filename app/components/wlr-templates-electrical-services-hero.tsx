import Link from "next/link";

const PANEL_SVG = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 672 504' aria-hidden='true' focusable='false'><g fill='none' stroke='currentColor' stroke-width='1'><path opacity='.26' d='M48 56H624V448H48ZM48 252H624M336 56V448M72 48V64m528-16v16M72 440v16m528-16v16'/><rect x='221' y='88' width='230' height='328' rx='4' fill='var(--surface-alt)'/><rect x='237' y='104' width='198' height='296' rx='4'/><path d='M237 138h198M237 365h198'/><rect x='259' y='159' width='154' height='185' rx='4'/><path d='M252 117h8m152 0h8M252 386h8m152 0h8'/><path stroke='var(--primary)' stroke-width='2' d='M391 240v24M451 252h74'/><circle cx='530' cy='252' r='5' stroke='var(--primary)'/></g></svg>`;

export default function WlrTemplatesElectricalServicesHero() {
  return (
    <section
      data-analytics-section="hero"
      className="bg-[var(--surface)] text-[var(--foreground)]"
    >
      <div
        className="mx-auto max-w-7xl px-6 md:px-12 py-[clamp(40px,3.33333vw,64px)] md:pt-6"
        style={{ minHeight: "calc(100svh - var(--site-header-height, 72px))" }}
      >
        <div className="grid grid-cols-1 gap-7 md:grid-cols-[minmax(0,29fr)_minmax(0,42fr)] md:items-center md:gap-12 md:min-h-full">
          <div className="min-w-0 flex flex-col justify-center">
            <p className="font-body inline-flex items-center gap-3 text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[.02em] text-[var(--foreground)]">
              <span
                aria-hidden="true"
                className="inline-block h-[2px] w-6 bg-[var(--primary)]"
              />
              Electrical services
            </p>
            <h1 className="font-heading mt-4 max-w-[390px] text-balance text-[clamp(36px,5.2vw,72px)] leading-[1.04] font-extrabold tracking-[-.045em]">
              Panel Upgrades
            </h1>
            <p className="font-body mt-[18px] max-w-[38ch] text-[clamp(16px,1.25vw,18px)] leading-[1.6] font-normal text-[var(--foreground)]/85">
              Replace or upgrade your home&rsquo;s electrical panel.
            </p>
            <div className="mt-7">
              <button
                type="button"
                data-open-quote="Panel Upgrades"
                data-quote-mode="quote"
                aria-haspopup="dialog"
                data-track-label="hero_request_estimate"
                className="inline-flex min-h-[48px] items-center justify-center rounded-[4px] bg-[var(--primary)] px-5 text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[.02em] text-[var(--primary-foreground)] transition-colors hover:bg-[var(--foreground)] hover:text-[var(--surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--surface)] motion-reduce:transition-none"
              >
                Request an Estimate
              </button>
            </div>
          </div>

          <figure className="min-w-0 m-0">
            <div
              className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-[4px] border border-[color-mix(in_srgb,var(--foreground)_24%,transparent)] bg-[var(--surface-alt)]"
              style={{ borderColor: "rgba(234,240,245,0.24)" }}
            >
              <div
                className="h-full w-full text-[var(--foreground)] [&>svg]:h-full [&>svg]:w-full"
                dangerouslySetInnerHTML={{ __html: PANEL_SVG }}
              />
            </div>
            <figcaption className="font-body mt-[10px] text-left text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[.02em] text-[var(--foreground)]/70">
              Electrical panel illustration
            </figcaption>
          </figure>
        </div>
      </div>
      <noscript>
        <Link href="/contact">Request an Estimate</Link>
      </noscript>
    </section>
  );
}

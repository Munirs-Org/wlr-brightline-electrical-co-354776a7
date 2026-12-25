import type { ComponentType, CSSProperties } from "react";
import * as GeneratedAssets from "../../components/generated-assets";

type ImageComponent = ComponentType<{
  alt?: string;
  loading?: "eager" | "lazy";
  decoding?: "sync" | "async" | "auto";
  className?: string;
  style?: CSSProperties;
}>;

const assetModule = GeneratedAssets as unknown as Record<string, unknown>;

function resolveImage(...candidates: string[]): ImageComponent | null {
  for (const name of candidates) {
    const candidate = assetModule[name];
    if (typeof candidate === "function") return candidate as ImageComponent;
  }
  return null;
}

const garageChargerImage = resolveImage(
  "GeneratedImage_garage_charger",
  "GeneratedImage_garage_charging_setup",
  "GeneratedImage_services_garage_charger",
  "GeneratedImage_ev_charger",
  "GeneratedImage_garage_charging",
  "GeneratedImage_ev_charger_installation"
);

const closedPanelImage = resolveImage(
  "GeneratedImage_closed_panel",
  "GeneratedImage_electrical_panel",
  "GeneratedImage_services_closed_panel",
  "GeneratedImage_panel_upgrade",
  "GeneratedImage_electrical_panel_closed",
  "GeneratedImage_electrical_panel_upgrade"
);

const rows = [
  {
    title: "EV charger installation",
    text: "Connect a wall-mounted charger where you park.",
    href: "/electrical-services/ev-charger-installation",
    caption: "Garage charging setup. Illustrative photo.",
    image: garageChargerImage,
    alt: "Wall-mounted EV charger installed in a residential garage",
    position: "56% 50%",
    copyFirst: true,
  },
  {
    title: "Electrical panel upgrades",
    text: "A panel upgrade replaces the existing electrical panel.",
    href: null,
    caption: "Closed electrical panel. Illustrative photo.",
    image: closedPanelImage,
    alt: "Closed residential electrical panel mounted on a wall",
    position: "50% 50%",
    copyFirst: false,
  },
] as const;

export default function ElectricalServicesAlternatingFeatureRows() {
  return (
    <section
      id="electrical-work-details"
      aria-labelledby="electrical-work-details-heading"
      className="bg-[var(--background)] py-[clamp(40px,3.33333vw,64px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="inline-flex items-center gap-3 font-sans text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[.02em] text-[var(--muted-foreground,#b9c5cf)]">
          <span aria-hidden="true" className="inline-block h-[2px] w-6 bg-[var(--primary)]" />
          A closer look
        </p>
        <h2
          id="electrical-work-details-heading"
          className="mt-3 font-heading text-[clamp(28px,3.4vw,48px)] leading-[1.12] font-[750] tracking-[-.035em] text-[var(--foreground)] text-balance max-w-[760px]"
        >
          From the garage to the electrical panel
        </h2>
        <p className="mt-3 font-sans text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[var(--muted-foreground,#b9c5cf)] max-w-[60ch]">
          Equipment, existing wiring and access can affect the cost of electrical work.
        </p>

        <div className="mt-6 border-t border-[var(--border)]" />

        {rows.map((row, i) => {
          const Image = row.image;
          return (
          <div
            key={row.title}
            className={
              i === 0
                ? "mt-6 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,424fr)_minmax(0,704fr)] lg:items-center lg:gap-14"
                : "mt-8 grid grid-cols-1 gap-4 border-t border-[var(--border)] pt-8 lg:grid-cols-[minmax(0,704fr)_minmax(0,424fr)] lg:items-center lg:gap-14"
            }
          >
            {/* Copy block */}
            <div
              className={
                row.copyFirst
                  ? "min-w-0 border-l border-[var(--primary)] pl-3.5 lg:pl-5"
                  : "min-w-0 border-l border-[var(--primary)] pl-3.5 lg:order-2 lg:pl-5"
              }
            >
              <h3 className="font-heading text-[clamp(20px,2vw,26px)] leading-[1.22] font-bold tracking-[-.02em] text-[var(--foreground)]">
                {row.href ? (
                  <a
                    href={row.href}
                    className="underline decoration-[var(--primary)] underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)]"
                  >
                    {row.title}
                  </a>
                ) : (
                  row.title
                )}
              </h3>
              <p className="mt-2 font-sans text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[var(--muted-foreground,#b9c5cf)] max-w-[38ch]">
                {row.text}
              </p>
            </div>

            {/* Figure */}
            <figure
              className={
                row.copyFirst
                  ? "min-w-0 lg:order-2"
                  : "min-w-0 lg:order-1 lg:row-start-1 lg:col-start-1"
              }
            >
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[4px] lg:aspect-[704/528]">
                {Image ? (
                  <Image
                    alt={row.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                    style={{ objectPosition: row.position }}
                  />
                ) : null}
              </div>
              <figcaption className="mt-2.5 font-sans text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[.02em] text-[var(--muted-foreground,#b9c5cf)]">
                {row.caption}
              </figcaption>
            </figure>
          </div>
          );
        })}

        <div className="mt-7 border-t border-[var(--border)] pt-4">
          <p className="font-sans text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[var(--foreground)] max-w-[60ch]">
            Every estimate accounts for the panel, the circuit run and the access to the work area, so the number you receive reflects the room as it is.
          </p>
        </div>
      </div>
    </section>
  );
}

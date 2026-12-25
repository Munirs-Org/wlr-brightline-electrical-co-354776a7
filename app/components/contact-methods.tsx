const ruleColor = "color-mix(in srgb, var(--foreground) 24%, transparent)";

export default function ContactMethods() {
  return (
    <section
      id="direct-contact"
      aria-labelledby="direct-contact-heading"
      className="bg-[var(--background)] py-[clamp(40px,3.33333vw,64px)] text-[var(--foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 min-[1100px]:grid-cols-[minmax(0,384fr)_minmax(0,752fr)] min-[1100px]:items-start min-[1100px]:gap-12">
          {/* Contact panel (DOM order first) */}
          <div
            className="min-w-0 rounded-[4px] border bg-[var(--surface)]"
            style={{ borderColor: ruleColor }}
          >
            <div className="px-5 pt-5 min-[1100px]:px-7 min-[1100px]:pt-7">
              <span
                aria-hidden="true"
                className="mb-[14px] block h-[2px] w-6 bg-[var(--primary)]"
              />
              <h2
                id="direct-contact-heading"
                className="font-jakarta max-w-[22ch] text-balance text-[clamp(28px,3.4vw,48px)] font-[750] leading-[1.12] tracking-[-.035em]"
              >
                Contact Brightline Electrical CO. Directly
              </h2>
            </div>

            <div
              className="mt-6 border-t"
              style={{ borderColor: ruleColor }}
            />

            <ul className="m-0 grid list-none grid-cols-1 gap-0 p-0 min-[960px]:grid-cols-2">
              <li className="min-w-0 px-5 py-6 min-[1100px]:px-7">
                <h3 className="font-jakarta text-[clamp(20px,2vw,26px)] font-bold leading-[1.22] tracking-[-.02em] text-[var(--primary)]">
                  Urgent electrical issue
                </h3>
                <a
                  href="tel:+15125550194"
                  data-track-label="phone_call"
                  className="mt-1.5 inline-flex min-h-[44px] max-w-full items-center font-jakarta text-[clamp(22px,2.5vw,36px)] font-bold leading-[1.15] tabular-nums underline decoration-[1px] underline-offset-4 hover:decoration-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:outline-offset-4"
                >
                  (512) 555-0194
                </a>
              </li>
              <li
                className="min-w-0 border-t px-5 py-6 min-[960px]:border-l min-[960px]:border-t-0 min-[1100px]:px-7"
                style={{ borderColor: ruleColor }}
              >
                <h3 className="font-jakarta text-[clamp(20px,2vw,26px)] font-bold leading-[1.22] tracking-[-.02em] text-[var(--primary)]">
                  Estimate questions
                </h3>
                <a
                  href="mailto:hello@brightlineelectricaltx.com"
                  className="mt-1.5 inline-flex min-h-[44px] max-w-full items-center font-inter text-[clamp(15px,1.25vw,18px)] font-semibold leading-[1.5] underline decoration-[1px] underline-offset-4 hover:decoration-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:outline-offset-4"
                  style={{ overflowWrap: "anywhere" }}
                >
                  hello@brightlineelectricaltx.com
                </a>
                <p className="mt-2 max-w-[30ch] font-inter text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[var(--foreground)]">
                  Include your city and a short description of the work.
                </p>
              </li>
            </ul>
          </div>

          {/* Figure */}
          <figure className="m-0 min-w-0">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[4px] bg-[var(--muted)] min-[1100px]:aspect-[384/288]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/wlr-placeholder.svg"
                alt="EV charger installation in a residential garage"
                className="h-full w-full object-cover"
                loading="eager"
                decoding="sync"
              />
            </div>
            <figcaption className="mt-2.5 text-left font-inter text-[clamp(13px,1vw,14px)] font-semibold leading-[1.45] tracking-[.02em] text-[var(--foreground)]">
              EV charger · Illustrative photo
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

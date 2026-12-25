import Link from "next/link";

export default function BlogEditorial() {
  return (
    <section
      id="emergency-troubleshooting-note"
      aria-labelledby="emergency-troubleshooting-note-heading"
      className="bg-[var(--surface-alt)] py-[clamp(40px,3.33333vw,64px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div
          className="grid grid-cols-1 items-center gap-3 border-y border-[color-mix(in_srgb,var(--foreground)_32%,transparent)] py-5 md:grid-cols-[minmax(0,360px)_minmax(0,1fr)] md:gap-x-8 md:py-6"
        >
          <div className="min-w-0">
            <span
              aria-hidden="true"
              className="mb-3 block h-[2px] w-6 bg-[var(--primary)]"
            />
            <h2
              id="emergency-troubleshooting-note-heading"
              className="font-heading max-w-[14ch] text-balance text-[clamp(28px,3.4vw,48px)] font-[750] leading-[1.12] tracking-[-.035em] text-white"
            >
              Emergency troubleshooting
            </h2>
          </div>

          <div className="min-w-0 md:border-l md:border-[color-mix(in_srgb,var(--foreground)_32%,transparent)] md:pl-8">
            <p className="font-body max-w-[52ch] text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-neutral-200">
              For emergency troubleshooting, call{" "}
              <a
                href="tel:+15125550194"
                data-track-label="phone_call"
                className="inline-flex min-h-[44px] items-center whitespace-nowrap font-semibold tabular-nums underline decoration-1 underline-offset-4 hover:decoration-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--foreground)]"
              >
                (512) 555-0194
              </a>{" "}
              instead of booking online.
            </p>
            <Link
              href="/emergency-electrical-repair"
              data-track-label="blog_view_emergency_repair_services"
              className="mt-1 inline-flex min-h-[44px] items-center justify-self-start text-[clamp(14px,1.1vw,16px)] font-[700] leading-[1.4] text-white underline decoration-1 underline-offset-4 hover:decoration-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--foreground)]"
            >
              View emergency repair services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

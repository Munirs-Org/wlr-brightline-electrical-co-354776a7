export default function ServiceAreasEmergencyCallout() {
  return (
    <section
      id="emergency-troubleshooting"
      data-analytics-section="emergency-troubleshooting"
      className="bg-[var(--surface)] py-[clamp(40px,3.33333vw,64px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div
          className="mx-auto max-w-[1184px] rounded-[4px] border border-[var(--border)] bg-[var(--background)] p-[18px] md:p-[24px_28px]"
          style={{ borderInlineStart: "2px solid var(--primary)" }}
        >
          <div className="grid grid-cols-1 gap-0 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-x-8">
            <div className="min-w-0">
              <h2 className="font-heading text-balance text-[clamp(28px,3.4vw,48px)] leading-[1.12] font-[750] tracking-[-.035em] text-[var(--foreground)] max-w-[25ch]">
                Emergency Troubleshooting
              </h2>
              <p className="mt-[6px] font-body text-[clamp(16px,1.25vw,18px)] leading-[1.6] font-normal text-[var(--foreground)]/80 max-w-[44ch]">
                Call Brightline for help with an electrical problem.
              </p>
            </div>

            <div className="min-w-0 mt-[10px] border-t border-[var(--border)] pt-[8px] md:mt-0 md:border-t-0 md:border-l md:pl-[28px]">
              <a
                href="tel:+15125550194"
                data-track-label="phone_call"
                className="inline-flex min-h-[44px] items-center py-[8px] font-body text-[clamp(18px,2vw,28px)] leading-[1.35] font-bold tracking-[-.02em] text-[var(--primary)] underline decoration-[1px] underline-offset-4 hover:text-[var(--foreground)] hover:decoration-[2px] focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:outline-none focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--background)] motion-reduce:transition-none"
                style={{ fontVariantNumeric: "tabular-nums" }}
              >
                (512) 555-0194
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

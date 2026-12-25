export default function HomeUrgentElectricalFaq() {
  return (
    <section
      id="home-urgent-question"
      data-analytics-section="home-urgent-electrical-faq"
      className="bg-[var(--surface)] py-[clamp(40px,3.33333vw,64px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,384px)_minmax(0,1fr)] lg:items-start lg:gap-16">
          <div className="flex flex-col gap-3">
            <p className="flex items-center gap-3 font-body text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[.02em] text-[#b9c5cf]">
              <span aria-hidden="true" className="inline-block h-[2px] w-6 bg-[var(--primary)]" />
              Before you book
            </p>
            <h2 className="font-heading text-balance text-[clamp(28px,3.4vw,48px)] leading-[1.12] font-[750] tracking-[-.035em] text-[var(--foreground)]">
              Questions about urgent repairs
            </h2>
          </div>

          <article
            className="min-w-0 rounded-[4px] border border-[#425560] bg-[var(--surface-alt)] p-4 md:p-6"
            style={{ padding: "24px" }}
          >
            <h3 className="w-full font-heading text-[clamp(20px,2vw,26px)] leading-[1.22] font-bold tracking-[-.02em] text-white">
              What if the problem is urgent?
            </h3>
            <p className="mt-2 font-body text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[#b9c5cf] max-w-[60ch]">
              Call{" "}
              <a
                href="tel:+15125550194"
                data-track-label="phone_call"
                className="inline-flex h-11 items-center whitespace-nowrap font-medium text-white underline decoration-[var(--primary)] underline-offset-[3px] hover:decoration-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--surface)] [font-variant-numeric:tabular-nums]"
              >
                (512) 555-0194
              </a>{" "}
              for emergency troubleshooting.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

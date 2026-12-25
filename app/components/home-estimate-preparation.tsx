export default function HomeEstimatePreparation() {
  return (
    <section
      id="home-estimate-note"
      data-analytics-section="home-estimate-preparation"
      className="border-y border-[#2c3b49] bg-[var(--surface-alt,#202d39)] py-[clamp(40px,3.33333vw,64px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,472px)_minmax(0,1fr)] lg:items-start lg:gap-16">
          <div className="flex min-w-0 flex-col gap-3">
            <p className="inline-flex items-center gap-3 font-body text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[.02em] text-[#b9c5cf]">
              <span aria-hidden="true" className="inline-block h-[2px] w-6 bg-[var(--primary,#c97a4a)]" />
              Estimates
            </p>
            <h2 className="font-heading text-balance text-[clamp(28px,3.4vw,48px)] leading-[1.12] font-[750] tracking-[-.035em] text-[var(--foreground,#eaf0f5)]">
              Before you request an estimate
            </h2>
          </div>
          <ul className="m-0 min-w-0 list-none border-l border-[#425560] p-0">
            <li className="py-3 pl-4 md:py-[14px] md:pl-6">
              <p className="max-w-[60ch] font-body text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[var(--foreground,#eaf0f5)]">
                Describe the electrical work you need.
              </p>
            </li>
            <li className="border-t border-[#425560] py-3 pl-4 md:py-[14px] md:pl-6">
              <p className="max-w-[60ch] font-body text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[var(--foreground,#eaf0f5)]">
                Equipment, existing wiring and access can affect the price.
              </p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

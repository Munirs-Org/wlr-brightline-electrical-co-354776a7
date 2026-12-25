const questions = [
  {
    title: "What affects the estimate?",
    text: "The equipment, existing wiring and access to the panel can affect the estimate.",
  },
  {
    title: "What if the problem is urgent?",
    text: "Call",
    phone: "(512) 555-0194",
    textAfter: "for emergency troubleshooting.",
  },
] as const;

export default function WlrTemplatesElectricalServicesServiceFaq() {
  return (
    <section
      id="panel-upgrade-questions"
      data-analytics-section="faq"
      aria-labelledby="panel-upgrade-questions-heading"
      className="bg-[var(--surface)] py-[clamp(40px,3.33333vw,64px)]"
    >
      <div className="mx-auto max-w-7xl border-box px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1fr)_32px_minmax(0,2fr)] md:gap-0 lg:grid-cols-[384px_32px_768px]">
          {/* Heading rail */}
          <div className="min-w-0">
            <h2
              id="panel-upgrade-questions-heading"
              className="inline-grid grid-cols-[36px_minmax(0,1fr)] items-start font-heading text-balance text-[clamp(28px,3.4vw,48px)] font-[750] leading-[1.12] tracking-[-.035em] text-[var(--foreground)]"
            >
              <span
                aria-hidden="true"
                className="mt-[0.62em] h-[2px] w-6 bg-[var(--primary)]"
              />
              <span className="min-w-0">Questions</span>
            </h2>
          </div>

          {/* Spacer column at desktop */}
          <div aria-hidden="true" className="hidden md:block" />

          {/* Open question ledger */}
          <div className="min-w-0">
            <ul className="m-0 list-none border-t border-[color-mix(in_srgb,var(--foreground)_24%,transparent)] p-0">
              {questions.map((q, i) => (
                <li
                  key={q.title}
                  className="border-b border-[color-mix(in_srgb,var(--foreground)_24%,transparent)] py-[18px] md:py-[22px] md:pb-5 md:pt-[22px]"
                >
                  <h3 className="m-0 max-w-[36ch] font-heading text-[clamp(20px,2vw,26px)] font-bold leading-[1.22] tracking-[-.02em] text-[var(--foreground)]">
                    {q.title}
                  </h3>
                  <p
                    className={`m-0 max-w-[60ch] font-body text-[clamp(16px,1.25vw,18px)] font-normal leading-[1.6] text-[var(--foreground)] ${
                      i > 0 ? "mt-2" : "mt-2"
                    }`}
                  >
                    {"phone" in q && q.phone ? (
                      <>
                        {q.text}{" "}
                        <a
                          href="tel:+15125550194"
                          data-track-label="phone_call"
                          className="inline-flex min-h-[44px] items-center whitespace-nowrap font-body text-[clamp(16px,1.25vw,18px)] tabular-nums text-[var(--foreground)] underline decoration-from-font underline-offset-4 [text-decoration-thickness:1px] hover:[text-decoration-thickness:2px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)]"
                        >
                          {q.phone}
                        </a>{" "}
                        {q.textAfter}
                      </>
                    ) : (
                      q.text
                    )}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

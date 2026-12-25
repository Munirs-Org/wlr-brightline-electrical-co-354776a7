import type { ReactElement } from "react";

const steps = [
  {
    title: "Describe the project",
    text: "Tell us what you want to change about your electrical panel.",
  },
  {
    title: "Review the existing panel",
    text: "Discuss the existing equipment, wiring and access to the panel.",
  },
  {
    title: "Discuss the estimate",
    text: "Ask what the estimate includes for your panel and breakers.",
  },
];

export default function WlrTemplatesElectricalServicesServicePlanning(): ReactElement {
  return (
    <section
      id="panel-upgrade-planning"
      aria-labelledby="panel-upgrade-planning-heading"
      className="border-t border-[#eaf0f5]/20 bg-[var(--color-surface-alt)] py-[clamp(40px,3.33333vw,64px)] text-[var(--color-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,13fr)] lg:items-start lg:gap-8">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-3 text-[clamp(13px,1vw,14px)] font-semibold leading-[1.45] tracking-[.02em]">
              <span
                aria-hidden="true"
                className="inline-block h-[2px] w-6 bg-[var(--color-primary)]"
              />
              Project details
            </p>
            <h2
              id="panel-upgrade-planning-heading"
              className="mt-3 font-heading text-balance text-[clamp(28px,3.4vw,48px)] font-[750] leading-[1.12] tracking-[-.035em]"
            >
              Planning a panel upgrade
            </h2>
            <p className="mt-4 max-w-[32ch] font-body text-[clamp(16px,1.25vw,18px)] leading-[1.6]">
              A panel upgrade can involve replacing both the panel and the
              breakers.
            </p>
          </div>

          <ol className="m-0 grid list-none grid-cols-1 rounded-[4px] border border-[var(--color-border)] bg-[var(--color-surface)] p-0 lg:grid-cols-3">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className={`min-w-0 p-5 lg:p-6 ${
                  index > 0
                    ? "border-t border-[var(--color-border)] lg:border-t-0 lg:border-l"
                    : ""
                }`}
              >
                <span className="font-body text-[clamp(13px,1vw,14px)] font-semibold leading-[1.45] tabular-nums text-[var(--color-primary)]">
                  {index + 1}.
                </span>
                <h3 className="mt-3 font-heading text-[clamp(20px,2vw,26px)] font-bold leading-[1.22] tracking-[-.02em]">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-[25ch] font-body text-[clamp(16px,1.25vw,18px)] leading-[1.6]">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

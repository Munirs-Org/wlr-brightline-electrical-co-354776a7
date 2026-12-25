import Link from "next/link";

const eyebrow = "Estimate details";
const heading = "What to tell us about your project";
const subheading = "Tell us what you want installed, upgraded or repaired.";
const keyPoint = "Equipment, existing wiring and access can affect the price.";
const question = "Can I request an estimate for a small business?";
const answer =
  "Yes. Brightline handles electrical work for homes and small businesses.";

export default function WlrTemplatesServiceAreasEstimateDetails() {
  return (
    <section
      id="estimate-details"
      data-analytics-section="estimate-details"
      className="w-full border-t border-[var(--color-border)] bg-[var(--color-surface-alt)] text-[var(--color-foreground)]"
      style={{ paddingBlock: "clamp(40px,3.33333vw,64px)" }}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid min-w-0 grid-cols-1 items-start gap-6 md:grid-cols-[minmax(0,34fr)_minmax(0,35fr)] md:gap-[clamp(32px,5.56vw,80px)]">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-[10px] font-sans text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[.02em] text-[var(--color-foreground)] before:inline-block before:h-[2px] before:w-6 before:bg-[var(--color-primary)]">
              {eyebrow}
            </p>
            <h2 className="mt-3 font-heading text-[clamp(28px,3.4vw,48px)] leading-[1.12] font-[750] tracking-[-.035em] text-balance max-w-[17ch]">
              {heading}
            </h2>
            <p className="mt-4 font-sans text-[clamp(16px,1.25vw,18px)] leading-[1.6] max-w-[46ch]">
              {subheading}
            </p>
            <p className="mt-2 font-sans text-[clamp(16px,1.25vw,18px)] leading-[1.6] max-w-[46ch]">
              {keyPoint}
            </p>
            <div className="mt-4 flex min-h-[44px] items-start">
              <Link
                href="/contact"
                data-track-label="estimate_details_contact"
                className="font-sans text-[clamp(14px,1.1vw,16px)] leading-[1.45] font-[650] text-[var(--color-foreground)] underline decoration-1 underline-offset-4 hover:decoration-2 focus-visible:ring-2 focus-visible:ring-[var(--color-foreground)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--color-surface-alt)]"
              >
                Contact Brightline
              </Link>
            </div>
          </div>

          <div
            className="min-w-0 rounded-[4px] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 md:p-7"
            style={{ padding: "28px" }}
          >
            <h3 className="font-heading text-[clamp(20px,2vw,26px)] leading-[1.22] font-bold tracking-[-.02em] text-balance max-w-[27ch]">
              {question}
            </h3>
            <div className="mt-4 border-t border-[var(--color-border)] pt-4">
              <p className="font-sans text-[clamp(16px,1.25vw,18px)] leading-[1.6] max-w-[46ch]">
                {answer}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

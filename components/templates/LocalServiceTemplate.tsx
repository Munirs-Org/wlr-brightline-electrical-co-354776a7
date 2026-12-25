import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import { readCptView, type CptView } from "@/components/templates/cpt-data";

export type LocalServiceData = unknown;

const WRAPPER =
  "mx-auto w-full max-w-[1280px] box-border px-[clamp(24px,3.33vw,48px)]";
const SECTION_PAD = "py-[clamp(40px,3.33333vw,64px)]";

function Tick() {
  return (
    <span
      aria-hidden="true"
      className="mt-[0.55em] inline-block h-[2px] w-6 shrink-0 bg-[var(--accent)]"
    />
  );
}

function Eyebrow({ text }: { text: string }) {
  if (!text) return null;
  return (
    <p className="flex items-start gap-[10px] font-inter text-[clamp(13px,1vw,14px)] font-semibold leading-[1.45] tracking-[.02em] text-[var(--foreground)]">
      <Tick />
      <span>{text}</span>
    </p>
  );
}

function PrimaryButton({
  href,
  label,
  dataOpenQuote,
}: {
  href: string;
  label: string;
  dataOpenQuote?: string;
}) {
  return (
    <Link
      href={href}
      data-open-quote={dataOpenQuote}
      className="inline-flex min-h-[48px] items-center justify-center rounded-[4px] border border-transparent bg-[var(--primary)] px-5 py-3 font-inter text-[clamp(14px,1.1vw,16px)] font-bold leading-[1.4] text-[var(--primary-foreground)] transition-colors hover:bg-[var(--foreground)] hover:text-[var(--primary-foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--background)] motion-reduce:transition-none"
    >
      {label}
    </Link>
  );
}

function TextLink({
  href,
  label,
  className = "",
}: {
  href: string;
  label: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-[44px] items-center font-inter text-[clamp(14px,1.1vw,16px)] font-semibold leading-[1.45] text-[var(--foreground)] underline decoration-[var(--accent)] underline-offset-4 hover:decoration-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--background)] ${className}`}
    >
      {label}
    </Link>
  );
}

const PANEL_SVG = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 480 320"
    aria-hidden="true"
    focusable="false"
    fill="none"
    className="h-[88%] w-[88%]"
  >
    <path d="M50 160h94m192 0h94M240 23v20m0 234v20" stroke="#657881" />
    <rect x="144" y="43" width="192" height="234" rx="4" fill="#2E414B" stroke="#AAB8BE" />
    <rect x="163" y="61" width="154" height="198" rx="4" fill="#24333B" stroke="#81929A" />
    <path d="M175 73h130M175 247h130" stroke="#52616A" />
    <rect x="295" y="144" width="8" height="32" rx="2" fill="#E3A786" />
    <circle cx="50" cy="160" r="3" fill="#E3A786" />
    <circle cx="430" cy="160" r="3" fill="#E3A786" />
  </svg>
);

export function LocalServiceTemplate({ data }: { data: LocalServiceData }) {
  const view: CptView = readCptView(data);

  const hero = view.hero;
  const sections = Array.isArray(view.sections) ? view.sections : [];
  const features = Array.isArray(view.features) ? view.features : [];
  const processSteps = Array.isArray(view.process?.steps) ? view.process.steps : [];
  const faqs = Array.isArray(view.faqs) ? view.faqs : [];
  const availableServices = Array.isArray(view.availableServices)
    ? view.availableServices
    : [];
  const relatedLinks = Array.isArray(view.relatedLinks) ? view.relatedLinks : [];
  const cta = view.cta;
  const tags = Array.isArray(view.tags) ? view.tags : [];

  const firstEyebrow = view.seo?.firstH2 || view.category || "Local Service";

  return (
    <div className="flex min-h-screen flex-1 flex-col bg-[var(--background)] text-[var(--foreground)]">
      {/* ============ HERO ============ */}
      <section
        className="flex flex-col justify-center bg-[#182229] text-[#F6F0E7]"
        style={{ minHeight: "calc(100svh - 80px)" }}
      >
        <div className={`${WRAPPER} ${SECTION_PAD} md:pt-6`}>
          <div className="grid items-center gap-7 md:grid-cols-[512px_616px] md:gap-14">
            <div className="flex flex-col gap-4 md:gap-5">
              <Eyebrow text={firstEyebrow} />
              <h1
                className="max-w-[512px] font-jakarta text-[clamp(36px,5.2vw,72px)] font-extrabold leading-[1.04] tracking-[-.045em] text-[#F6F0E7]"
                style={{ textWrap: "balance" } as React.CSSProperties}
              >
                {hero?.headline || view.title}
              </h1>
              {hero?.subheadline ? (
                <p className="max-w-[38ch] font-inter text-[clamp(16px,1.25vw,18px)] font-normal leading-[1.6] text-[#F6F0E7]/90">
                  {hero.subheadline}
                </p>
              ) : null}
              {hero?.ctaText && hero?.ctaLink ? (
                <div className="pt-3">
                  <PrimaryButton
                    href={hero.ctaLink}
                    label={hero.ctaText}
                    dataOpenQuote={view.title}
                  />
                </div>
              ) : null}
            </div>
            <figure className="m-0">
              <div
                className="grid aspect-[4/3] place-items-center rounded-[4px] border border-[#52616A] bg-[var(--surface)] md:aspect-[4/3] max-md:aspect-video"
                style={{ aspectRatio: undefined }}
              >
                {PANEL_SVG}
              </div>
              {features[0]?.title ? (
                <figcaption className="mt-[10px] text-left font-inter text-[clamp(13px,1vw,14px)] font-semibold leading-[1.45] tracking-[.02em] text-[#F6F0E7]/80">
                  {features[0].title}
                </figcaption>
              ) : null}
            </figure>
          </div>
        </div>
      </section>

      {/* ============ CATALOG ============ */}
      {features.length > 0 ? (
        <section className="border-t border-[#52616A] bg-[#202D36] text-[var(--foreground)]">
          <div className={`${WRAPPER} ${SECTION_PAD}`}>
            <div className="grid items-start gap-8 md:grid-cols-[328px_800px] md:gap-14">
              <div className="flex flex-col gap-3 md:gap-3">
                <Eyebrow text="Offerings" />
                <h2
                  className="max-w-[328px] font-jakarta text-[clamp(28px,3.4vw,48px)] font-bold leading-[1.12] tracking-[-.035em]"
                  style={{ textWrap: "balance" } as React.CSSProperties}
                >
                  Electrical upgrades, installations, and repairs
                </h2>
                {availableServices.length > 0 ? (
                  <div className="pt-3">
                    <TextLink
                      href={availableServices[0]?.href ?? "/local-services"}
                      label={availableServices[0]?.label ?? "All local services"}
                    />
                  </div>
                ) : (
                  <div className="pt-3">
                    <TextLink href="/local-services" label="Browse all local services" />
                  </div>
                )}
              </div>
              <ul className="m-0 list-none rounded-[4px] border border-[#52616A] bg-[var(--background)] p-0">
                {features.map((feature: CptView["features"][number], i: number) => (
                  <li
                    key={`feature-${i}`}
                    className={`grid grid-cols-[8px_minmax(0,1fr)] items-start gap-3 px-4 py-4 md:gap-4 md:px-6 md:py-[22px] ${
                      i > 0 ? "border-t border-[#52616A]" : ""
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-[10px] h-1.5 w-1.5 rounded-full border border-[var(--accent)] ${
                        i === 0 ? "bg-[var(--accent)]" : ""
                      }`}
                    />
                    <div className="min-w-0">
                      <h3 className="font-jakarta text-[clamp(20px,2vw,26px)] font-bold leading-[1.22] tracking-[-.02em]">
                        {feature.title}
                      </h3>
                      {feature.description ? (
                        <p className="mt-1.5 max-w-[60ch] font-inter text-[clamp(16px,1.25vw,18px)] font-normal leading-[1.6] text-[var(--muted-foreground)]">
                          {feature.description}
                        </p>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ) : null}

      {/* ============ SECTION BANDS ============ */}
      {sections.map((section: CptView["sections"][number], i: number) => {
        const paragraphs = Array.isArray(section.paragraphs) ? section.paragraphs : [];
        const bullets = Array.isArray(section.bullets) ? section.bullets : [];
        const stats = Array.isArray(section.stats) ? section.stats : [];
        const tableHeaders = section.table?.headers ?? [];
        const tableRows = section.table?.rows ?? [];
        const eyebrow = i === 0 && firstEyebrow ? firstEyebrow : section.eyebrow || "Details";
        const flip = i % 2 === 1;

        return (
          <section
            key={`section-${section.id || i}`}
            className={`border-t border-[#52616A] bg-[#182229] text-[var(--foreground)] ${
              flip ? "bg-[#1C2830]" : ""
            }`}
          >
            <div className={`${WRAPPER} ${SECTION_PAD}`}>
              <div className="grid items-start gap-8 md:grid-cols-[512px_616px] md:gap-14">
                <div
                  className={`flex flex-col gap-4 ${
                    flip ? "md:order-2" : "md:order-1"
                  }`}
                >
                  <Eyebrow text={eyebrow} />
                  <h2
                    className="max-w-[16ch] font-jakarta text-[clamp(28px,3.4vw,48px)] font-bold leading-[1.12] tracking-[-.035em]"
                    style={{ textWrap: "balance" } as React.CSSProperties}
                  >
                    {section.heading}
                  </h2>
                  {paragraphs.map((paragraph: string, p: number) => (
                    <p
                      key={`p-${p}`}
                      className="max-w-[39ch] font-inter text-[clamp(16px,1.25vw,18px)] font-normal leading-[1.6] text-[var(--muted-foreground)]"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {bullets.length > 0 ? (
                    <ul className="m-0 mt-2 list-none p-0">
                      {bullets.map((bullet: string, b: number) => (
                        <li
                          key={`b-${b}`}
                          className="flex items-start gap-3 border-t border-[#52616A] py-3 font-inter text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[var(--foreground)] first:border-t-0"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full border border-[var(--accent)]"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {stats.length > 0 ? (
                    <dl className="m-0 mt-4 grid grid-cols-2 gap-6">
                      {stats.map((stat: CptView["sections"][number]["stats"][number], s: number) => (
                        <div key={`s-${s}`} className="min-w-0">
                          <dt className="font-inter text-[clamp(13px,1vw,14px)] font-semibold leading-[1.45] tracking-[.02em] text-[var(--muted-foreground)]">
                            {stat.label}
                          </dt>
                          <dd className="m-0 font-jakarta text-[clamp(28px,3.4vw,48px)] font-bold leading-[1.12] tracking-[-.035em] tabular-nums text-[var(--accent)]">
                            {stat.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}
                </div>
                <div className={`min-w-0 ${flip ? "md:order-1" : "md:order-2"}`}>
                  {section.imageUrl ? (
                    <figure className="m-0">
                      <div className="aspect-[4/3] overflow-hidden rounded-[4px] border border-[#52616A] bg-[var(--surface)]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={section.imageUrl}
                          alt={section.imageAlt || section.heading}
                          loading="eager"
                          decoding="sync"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </figure>
                  ) : null}
                  {tableHeaders.length > 0 && tableRows.length > 0 ? (
                    <div className="overflow-x-auto rounded-[4px] border border-[#52616A]">
                      <table className="w-full border-collapse text-left">
                        <thead>
                          <tr className="border-b border-[#52616A] bg-[var(--surface)]">
                            {tableHeaders.map((header: string, h: number) => (
                              <th
                                key={`th-${h}`}
                                scope="col"
                                className="px-5 py-3 font-inter text-[clamp(13px,1vw,14px)] font-semibold leading-[1.45] tracking-[.02em] text-[var(--foreground)]"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {tableRows.map((row: string[], r: number) => (
                            <tr
                              key={`tr-${r}`}
                              className="border-b border-[#52616A] last:border-b-0"
                            >
                              {row.map((cell: string, c: number) => (
                                <td
                                  key={`td-${c}`}
                                  className="px-5 py-3 font-inter text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[var(--muted-foreground)] tabular-nums"
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : null}
                  {!section.imageUrl && tableHeaders.length === 0 ? (
                    <div className="rounded-[4px] border border-[#52616A] border-l-[var(--accent)] bg-[var(--surface-alt)] p-6">
                      <h3 className="font-jakarta text-[clamp(20px,2vw,26px)] font-bold leading-[1.22] tracking-[-.02em]">
                        {section.heading}
                      </h3>
                      {paragraphs[0] ? (
                        <p className="mt-2 max-w-[40ch] font-inter text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[var(--foreground)]">
                          {paragraphs[0]}
                        </p>
                      ) : null}
                      {hero?.ctaText && hero?.ctaLink ? (
                        <div className="mt-2">
                          <TextLink href={hero.ctaLink} label={hero.ctaText} />
                        </div>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* ============ PROCESS ============ */}
      {processSteps.length > 0 ? (
        <section className="border-t border-[#52616A] bg-[#202D36] text-[var(--foreground)]">
          <div className={`${WRAPPER} ${SECTION_PAD}`}>
            <Eyebrow text="Process" />
            <h2
              className="mt-3 max-w-[24ch] font-jakarta text-[clamp(28px,3.4vw,48px)] font-bold leading-[1.12] tracking-[-.035em]"
              style={{ textWrap: "balance" } as React.CSSProperties}
            >
              {view.process?.heading || "How we work"}
            </h2>
            <ol className="m-0 mt-8 list-none rounded-[4px] border border-[#52616A] bg-[var(--background)] p-0">
              {processSteps.map((step: CptView["process"]["steps"][number], s: number) => (
                <li
                  key={`step-${s}`}
                  className={`grid grid-cols-[8px_minmax(0,1fr)] items-start gap-3 px-4 py-4 md:gap-4 md:px-6 md:py-[22px] ${
                    s > 0 ? "border-t border-[#52616A]" : ""
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`mt-[10px] h-1.5 w-1.5 rounded-full border border-[var(--accent)] ${
                      s === 0 ? "bg-[var(--accent)]" : ""
                    }`}
                  />
                  <div className="min-w-0">
                    <h3 className="font-jakarta text-[clamp(20px,2vw,26px)] font-bold leading-[1.22] tracking-[-.02em] tabular-nums">
                      <span className="text-[var(--accent)]">{s + 1}.</span> {step.title}
                    </h3>
                    {step.description ? (
                      <p className="mt-1.5 max-w-[60ch] font-inter text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[var(--muted-foreground)]">
                        {step.description}
                      </p>
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      {/* ============ EDITORIAL / URGENT NOTE ============ */}
      <section className="border-t border-[#52616A] bg-[#182229] text-[var(--foreground)]">
        <div className={`${WRAPPER} ${SECTION_PAD}`}>
          <div className="grid items-start gap-6 md:grid-cols-[512px_616px] md:gap-14">
            <div className="flex flex-col gap-4 md:order-2">
              <Eyebrow text="Next Step" />
              <h2
                className="max-w-[16ch] font-jakarta text-[clamp(28px,3.4vw,48px)] font-bold leading-[1.12] tracking-[-.035em]"
                style={{ textWrap: "balance" } as React.CSSProperties}
              >
                Request a free estimate
              </h2>
              <p className="max-w-[39ch] font-inter text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[var(--muted-foreground)]">
                Tell us about your panel, wiring, or lighting project and we will
                schedule a walkthrough with a clear, written quote.
              </p>
              {hero?.ctaText && hero?.ctaLink ? (
                <div className="pt-2">
                  <PrimaryButton
                    href={hero.ctaLink}
                    label={hero.ctaText}
                    dataOpenQuote={view.title}
                  />
                </div>
              ) : null}
              {view.parentArea ? (
                <p className="font-inter text-[clamp(13px,1vw,14px)] font-semibold leading-[1.45] tracking-[.02em] text-[var(--muted-foreground)]">
                  Serving{" "}
                  <Link
                    href={view.parentArea.href}
                    className="underline decoration-[var(--accent)] underline-offset-4 hover:decoration-2"
                  >
                    {view.parentArea.label}
                  </Link>
                  {view.parentService ? ` and nearby ${view.parentService} work` : ""}
                </p>
              ) : null}
            </div>
            <aside className="w-full rounded-[4px] border border-[#52616A] border-l-[var(--accent)] bg-[var(--surface-alt)] p-4 md:order-1 md:p-6">
              <h3 className="font-jakarta text-[clamp(20px,2vw,26px)] font-bold leading-[1.22] tracking-[-.02em]">
                {faqs[0]?.question || "What if the problem is urgent?"}
              </h3>
              <p className="mt-2 max-w-[40ch] font-inter text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[var(--foreground)]">
                {faqs[0]?.answer ||
                  "Call (512) 555-0194 for emergency troubleshooting. We triage unsafe conditions first."}
              </p>
              <div className="mt-2">
                <TextLink href="/contact" label="Contact Brightline Electrical Co." />
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ============ FAQS ============ */}
      {faqs.length > 1 ? (
        <section className="border-t border-[#52616A] bg-[#202D36] text-[var(--foreground)]">
          <div className={`${WRAPPER} ${SECTION_PAD}`}>
            <Eyebrow text="Questions" />
            <h2
              className="mt-3 max-w-[24ch] font-jakarta text-[clamp(28px,3.4vw,48px)] font-bold leading-[1.12] tracking-[-.035em]"
              style={{ textWrap: "balance" } as React.CSSProperties}
            >
              Common questions
            </h2>
            <div className="mt-8">
              {faqs.slice(1).map((faq: CptView["faqs"][number], f: number) => (
                <details
                  key={`faq-${f}`}
                  className="group border-b border-[#52616A] first:border-t"
                >
                  <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 py-4 font-jakarta text-[clamp(20px,2vw,26px)] font-bold leading-[1.22] tracking-[-.02em] marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[#202D36]">
                    {faq.question}
                    <span
                      aria-hidden="true"
                      className="text-[var(--accent)] transition-transform group-open:rotate-45 motion-reduce:transition-none"
                    >
                      +
                    </span>
                  </summary>
                  <p className="max-w-[60ch] pb-5 font-inter text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[var(--muted-foreground)]">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* ============ RELATED ============ */}
      <section className="border-t border-[#52616A] bg-[#182229] text-[var(--foreground)]">
        <div className={`${WRAPPER} ${SECTION_PAD}`}>
          <Eyebrow text="Nearby Work" />
          <h2
            className="mt-3 max-w-[24ch] font-jakarta text-[clamp(28px,3.4vw,48px)] font-bold leading-[1.12] tracking-[-.035em]"
            style={{ textWrap: "balance" } as React.CSSProperties}
          >
            Related local services
          </h2>
          <div className="mt-8">
            <DynamicPostFeed
              postTypeSlug="local-services"
              contextual={{ currentSlug: view.slug, tags }}
              limit={3}
            />
          </div>
          {relatedLinks.length > 0 ? (
            <ul className="m-0 mt-8 flex list-none flex-wrap gap-x-8 gap-y-2 p-0">
              {relatedLinks.map((link: CptView["relatedLinks"][number], r: number) => (
                <li key={`rel-${r}`}>
                  <TextLink href={link.href} label={link.label} />
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </section>

      {/* ============ CTA BAND ============ */}
      {cta?.headline ? (
        <section className="border-t border-[#52616A] bg-[#10171C] text-[#F6F0E7]">
          <div className={`${WRAPPER} ${SECTION_PAD}`}>
            <div className="flex flex-col items-start gap-5 md:flex-row md:items-center md:justify-between md:gap-14">
              <div className="border-l-[var(--accent)] py-1 pl-3.5 md:pl-5">
                <h2
                  className="max-w-[24ch] font-jakarta text-[clamp(28px,3.4vw,48px)] font-bold leading-[1.12] tracking-[-.035em] text-[#F6F0E7]"
                  style={{ textWrap: "balance" } as React.CSSProperties}
                >
                  {cta.headline}
                </h2>
                {cta.description ? (
                  <p className="mt-2.5 max-w-[48ch] font-inter text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[#F6F0E7]/85">
                    {cta.description}
                  </p>
                ) : null}
              </div>
              {cta.buttonText && cta.buttonLink ? (
                <div className="shrink-0 md:pl-3.5">
                  <PrimaryButton
                    href={cta.buttonLink}
                    label={cta.buttonText}
                    dataOpenQuote={view.title}
                  />
                </div>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}

export default LocalServiceTemplate;

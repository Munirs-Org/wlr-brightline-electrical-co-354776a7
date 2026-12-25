import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import { readCptView, type CptView } from "@/components/templates/cpt-data";

export type ElectricalServiceData = unknown;

const RULE = "rgba(234,240,245,0.24)";

function Tick() {
  return <span aria-hidden="true" className="inline-block h-[2px] w-6 bg-[var(--primary)]" />;
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-3 font-inter text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[0.02em] text-[var(--foreground)]">
      <Tick />
      <span>{children}</span>
    </p>
  );
}

export function ElectricalServiceTemplate({ data }: { data: ElectricalServiceData }) {
  const view: CptView = readCptView(data);

  const hero = view.hero;
  const cta = view.cta;
  const process = view.process;
  const processSteps = process && Array.isArray(process.steps) ? process.steps : [];
  const features = Array.isArray(view.features) ? view.features : [];
  const faqs = Array.isArray(view.faqs) ? view.faqs : [];
  const sections = Array.isArray(view.sections) ? view.sections : [];
  const relatedLinks = Array.isArray(view.relatedLinks) ? view.relatedLinks : [];
  const availableServices = Array.isArray(view.availableServices) ? view.availableServices : [];
  const parentArea = view.parentArea ?? null;

  const heroCtaText = hero?.ctaText || "Schedule Free Estimate";
  const heroCtaLink = hero?.ctaLink || "/contact";

  return (
    <div className="flex-1 min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* 1. HERO */}
      <section
        className="bg-[var(--surface)] text-[var(--foreground)]"
        style={{ minHeight: "calc(100svh - var(--site-header-height))" }}
      >
        <div className="mx-auto w-full max-w-[1280px] border-box px-[clamp(24px,3.33vw,48px)] pt-6 pb-[clamp(40px,3.33333vw,64px)] md:pt-0 md:flex md:min-h-[calc(100svh - var(--site-header-height))] md:items-center">
          <div className="grid w-full items-center gap-8 md:grid-cols-[minmax(0,29fr)_minmax(0,42fr)] md:gap-12">
            <div className="max-w-[390px]">
              <Eyebrow>Brightline Electrical Co.</Eyebrow>
              <h1
                className="mt-4 font-jakarta font-extrabold text-[clamp(36px,5.2vw,72px)] leading-[1.04] tracking-[-0.045em] text-[var(--foreground)]"
                style={{ textWrap: "balance" }}
              >
                {view.title}
              </h1>
              {hero?.subheadline ? (
                <p className="mt-[18px] max-w-[38ch] font-inter text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[var(--muted-foreground)]">
                  {hero.subheadline}
                </p>
              ) : null}
              <div className="mt-7">
                <Link
                  href={heroCtaLink}
                  data-open-quote={view.title}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-[4px] bg-[var(--primary)] px-5 py-2.5 font-inter text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[0.02em] text-[var(--primary-foreground)] transition-colors hover:bg-[var(--foreground)] hover:text-[var(--background)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)] motion-reduce:transition-none"
                >
                  {heroCtaText}
                </Link>
              </div>
            </div>
            <figure className="m-0">
              <div className="aspect-[4/3] w-full rounded-[4px] border bg-[var(--surface)] text-[var(--foreground)]" style={{ borderColor: RULE }}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 672 504" aria-hidden="true" focusable="false" width="100%" height="100%">
                  <g fill="none" stroke="currentColor" strokeWidth="1">
                    <path opacity=".26" d="M48 56H624V448H48ZM48 252H624M336 56V448M72 48V64m528-16v16M72 440v16m528-16v16" />
                    <rect x="221" y="88" width="230" height="328" rx="4" fill="var(--surface-alt)" />
                    <rect x="237" y="104" width="198" height="296" rx="4" />
                    <path d="M237 138h198M237 365h198" />
                    <rect x="259" y="159" width="154" height="185" rx="4" />
                    <path d="M252 117h8m152 0h8M252 386h8m152 0h8" />
                    <path stroke="var(--primary)" strokeWidth="2" d="M391 240v24M451 252h74" />
                    <circle cx="530" cy="252" r="5" stroke="var(--primary)" />
                  </g>
                </svg>
              </div>
              {view.hero && null}
              <figcaption className="mt-2.5 text-left font-inter text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[0.02em] text-[var(--muted-foreground)]">
                {view.category || "Licensed residential and light commercial electrical work"}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 2. FEATURES / PROCESS PLANNING PANEL */}
      {features.length > 0 || processSteps.length > 0 ? (
        <section className="border-t bg-[var(--surface-alt)] text-[var(--foreground)]" style={{ borderColor: "rgba(234,240,245,0.2)" }}>
          <div className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.33vw,48px)] py-[clamp(40px,3.33333vw,64px)]">
            <div className="grid items-start gap-6 md:grid-cols-[minmax(0,5fr)_minmax(0,13fr)] md:gap-8">
              <div>
                <Eyebrow>Scope of work</Eyebrow>
                <h2 className="mt-3 font-jakarta font-bold text-[clamp(28px,3.4vw,48px)] leading-[1.12] tracking-[-0.035em] text-[var(--foreground)]" style={{ textWrap: "balance" }}>
                  {process?.heading || "What this service covers"}
                </h2>
                {features.length > 0 ? (
                  <p className="mt-4 max-w-[32ch] font-inter text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[var(--foreground)]">
                    {features[0].description}
                  </p>
                ) : null}
              </div>
              {processSteps.length > 0 ? (
                <ol className="m-0 grid list-decimal grid-cols-1 rounded-[4px] border bg-[var(--surface)] p-0 md:grid-cols-3" style={{ borderColor: RULE }}>
                  {processSteps.map((step: { title: string; description: string }, i: number) => (
                    <li
                      key={step.title || i}
                      className="p-5 md:p-6 marker:font-inter marker:text-[clamp(13px,1vw,14px)] marker:leading-[1.45] marker:font-semibold marker:text-[var(--primary)] [font-variant-numeric:tabular-nums] md:border-l first:border-l-0"
                      style={{ borderColor: RULE }}
                    >
                      <span className="block font-inter text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[0.02em] text-[var(--primary)] [font-variant-numeric:tabular-nums]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-3 font-jakarta font-bold text-[clamp(20px,2vw,26px)] leading-[1.22] tracking-[-0.02em] text-[var(--foreground)]">
                        {step.title}
                      </h3>
                      <p className="mt-2 max-w-[25ch] font-inter text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[var(--muted-foreground)]">
                        {step.description}
                      </p>
                    </li>
                  ))}
                </ol>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      {/* DATA SECTIONS: varied bands */}
      {sections.map((section: CptView["sections"][number], i: number) => {
        const paragraphs = Array.isArray(section.paragraphs) ? section.paragraphs : [];
        const bullets = Array.isArray(section.bullets) ? section.bullets : [];
        const stats = Array.isArray(section.stats) ? section.stats : [];
        const tableHeaders = section.table?.headers ?? [];
        const tableRows = section.table?.rows ?? [];
        const eyebrow = i === 0 && section.eyebrow === "" ? view.seo?.firstH2 || "" : section.eyebrow;
        const dark = i % 2 === 1;
        return (
          <section
            key={section.id || i}
            className={`${dark ? "bg-[var(--surface-alt)]" : "bg-[var(--surface)]"} text-[var(--foreground)] border-t`}
            style={{ borderColor: "rgba(234,240,245,0.2)" }}
          >
            <div className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.33vw,48px)] py-[clamp(40px,3.33333vw,64px)]">
              <div className={`grid items-start gap-8 md:grid-cols-2 ${i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""}`}>
                <div>
                  {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
                  <h2 className={`${eyebrow ? "mt-3" : ""} font-jakarta font-bold text-[clamp(28px,3.4vw,48px)] leading-[1.12] tracking-[-0.035em] text-[var(--foreground)]`} style={{ textWrap: "balance" }}>
                    {section.heading}
                  </h2>
                  {paragraphs.map((p: string, j: number) => (
                    <p key={j} className="mt-4 max-w-[60ch] font-inter text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[var(--muted-foreground)]">
                      {p}
                    </p>
                  ))}
                  {bullets.length > 0 ? (
                    <ul className="mt-5 m-0 list-none space-y-2 p-0">
                      {bullets.map((b: string, j: number) => (
                        <li key={j} className="flex items-start gap-3 font-inter text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[var(--foreground)]">
                          <span aria-hidden="true" className="mt-[0.65em] inline-block h-[2px] w-4 shrink-0 bg-[var(--primary)]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {stats.length > 0 ? (
                    <dl className="mt-6 grid grid-cols-2 gap-4">
                      {stats.map((s: { value: string; label: string }, j: number) => (
                        <div key={j} className="rounded-[4px] border p-4" style={{ borderColor: RULE }}>
                          <dt className="font-inter text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[0.02em] text-[var(--muted-foreground)]">{s.label}</dt>
                          <dd className="mt-1 font-jakarta text-[clamp(24px,2.4vw,32px)] font-bold [font-variant-numeric:tabular-nums] text-[var(--foreground)]">{s.value}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}
                  {tableHeaders.length > 0 && tableRows.length > 0 ? (
                    <div className="mt-6 overflow-x-auto rounded-[4px] border" style={{ borderColor: RULE }}>
                      <table className="w-full border-collapse text-left">
                        <thead>
                          <tr>
                            {tableHeaders.map((h: string, j: number) => (
                              <th key={j} scope="col" className="border-b p-4 font-inter text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[0.02em] text-[var(--foreground)]" style={{ borderColor: RULE }}>
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {tableRows.map((row: string[], j: number) => (
                            <tr key={j}>
                              {row.map((cell: string, k: number) => (
                                <td key={k} className="p-4 font-inter text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[var(--muted-foreground)] [font-variant-numeric:tabular-nums]">
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : null}
                </div>
                {section.imageUrl ? (
                  <figure className="m-0">
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-[4px] border" style={{ borderColor: RULE }}>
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
              </div>
            </div>
          </section>
        );
      })}

      {/* 3. FAQ LEDGER */}
      {faqs.length > 0 ? (
        <section className="border-t bg-[var(--surface)] text-[var(--foreground)]" style={{ borderColor: "rgba(234,240,245,0.2)" }}>
          <div className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.33vw,48px)] py-[clamp(40px,3.33333vw,64px)]">
            <div className="grid items-start gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-8">
              <h2 className="font-jakarta font-bold text-[clamp(28px,3.4vw,48px)] leading-[1.12] tracking-[-0.035em] text-[var(--foreground)]" style={{ textWrap: "balance" }}>
                <span className="inline-grid grid-cols-[36px_1fr] items-start">
                  <span aria-hidden="true" className="mt-[0.6em] inline-block h-[2px] w-6 bg-[var(--primary)]" />
                  <span>Questions</span>
                </span>
              </h2>
              <div className="border-t" style={{ borderColor: RULE }}>
                {faqs.map((faq: { question: string; answer: string }, i: number) => {
                  const phoneMatch = faq.answer.match(/\(\d{3}\)\s?\d{3}-\d{4}/);
                  const before = phoneMatch ? faq.answer.slice(0, phoneMatch.index ?? 0) : faq.answer;
                  const after = phoneMatch ? faq.answer.slice((phoneMatch.index ?? 0) + phoneMatch[0].length) : "";
                  const tel = phoneMatch ? phoneMatch[0].replace(/[^\d]/g, "") : "";
                  return (
                    <div key={i} className="border-b px-0 pb-5 pt-[22px]" style={{ borderColor: RULE }}>
                      <h3 className="m-0 max-w-[36ch] font-jakarta font-bold text-[clamp(20px,2vw,26px)] leading-[1.22] tracking-[-0.02em] text-[var(--foreground)]">
                        {faq.question}
                      </h3>
                      <p className="mt-2 max-w-[60ch] font-inter text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[var(--muted-foreground)]">
                        {phoneMatch ? (
                          <>
                            {before}
                            <a
                              href={`tel:+1${tel}`}
                              className="inline-flex min-h-[44px] items-center text-[var(--foreground)] underline decoration-[from-font] [text-decoration-thickness:1px] [text-underline-offset:4px] hover:[text-decoration-thickness:2px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)] [white-space:nowrap]"
                            >
                              {phoneMatch[0]}
                            </a>
                            {after}
                          </>
                        ) : (
                          faq.answer
                        )}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* RELATED ELECTRICAL SERVICES */}
      <section className="border-t bg-[var(--surface)] text-[var(--foreground)]" style={{ borderColor: "rgba(234,240,245,0.2)" }}>
        <div className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.33vw,48px)] py-[clamp(40px,3.33333vw,64px)]">
          <Eyebrow>More electrical services</Eyebrow>
          <h2 className="mt-3 font-jakarta font-bold text-[clamp(28px,3.4vw,48px)] leading-[1.12] tracking-[-0.035em] text-[var(--foreground)]" style={{ textWrap: "balance" }}>
            Related work by Brightline
          </h2>
          <div className="mt-8">
            <DynamicPostFeed postTypeSlug="electrical-services" contextual={{ currentSlug: view.slug, tags: view.tags }} limit={3} />
          </div>
          {availableServices.length > 0 || relatedLinks.length > 0 || parentArea ? (
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
              {parentArea ? (
                <Link href={parentArea.href} className="font-inter text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[0.02em] text-[var(--foreground)] underline [text-decoration-thickness:1px] [text-underline-offset:4px] hover:[text-decoration-thickness:2px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)]">
                  {parentArea.label}
                </Link>
              ) : null}
              {availableServices.map((s: { label: string; href: string }, i: number) => (
                <Link key={i} href={s.href} className="font-inter text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[0.02em] text-[var(--muted-foreground)] underline [text-decoration-thickness:1px] [text-underline-offset:4px] hover:text-[var(--foreground)] hover:[text-decoration-thickness:2px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)]">
                  {s.label}
                </Link>
              ))}
              {relatedLinks.map((l: { label: string; href: string }, i: number) => (
                <Link key={i} href={l.href} className="font-inter text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[0.02em] text-[var(--muted-foreground)] underline [text-decoration-thickness:1px] [text-underline-offset:4px] hover:text-[var(--foreground)] hover:[text-decoration-thickness:2px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)]">
                  {l.label}
                </Link>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      {/* 4. CTA BAND */}
      {cta?.headline ? (
        <section className="border-t bg-[var(--background)] text-[var(--foreground)]" style={{ borderColor: RULE }}>
          <div className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.33vw,48px)] py-[clamp(40px,3.33333vw,64px)]">
            <div className="grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,408px)] md:gap-8">
              <div>
                <h2 className="max-w-[560px] font-jakarta font-bold text-[clamp(28px,3.4vw,48px)] leading-[1.12] tracking-[-0.035em] text-[var(--foreground)]" style={{ textWrap: "balance" }}>
                  {cta.headline}
                </h2>
                {cta.description ? (
                  <p className="mt-3 max-w-[48ch] font-inter text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[var(--muted-foreground)]">
                    {cta.description}
                  </p>
                ) : null}
              </div>
              <div className="flex flex-col gap-3 md:flex-row md:justify-end md:flex-wrap">
                <Link
                  href={cta.buttonLink || "/contact"}
                  data-open-quote={view.title}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-[4px] border border-transparent bg-[var(--primary)] px-[18px] py-2.5 font-inter text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[0.02em] text-[var(--primary-foreground)] transition-colors hover:bg-[var(--foreground)] hover:text-[var(--background)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)] motion-reduce:transition-none"
                >
                  {cta.buttonText || "Schedule Free Estimate"}
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-[4px] border px-[18px] py-2.5 font-inter text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[0.02em] text-[var(--foreground)] underline [text-decoration-thickness:1px] [text-underline-offset:4px] transition-colors hover:border-[var(--foreground)] hover:[text-decoration-thickness:2px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)] motion-reduce:transition-none"
                  style={{ borderColor: "rgba(234,240,245,0.45)" }}
                >
                  Contact us
                </Link>
              </div>
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}

export default ElectricalServiceTemplate;

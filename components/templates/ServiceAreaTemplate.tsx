"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import { readCptView, type CptView } from "@/components/templates/cpt-data";

export type ServiceAreaData = unknown;

const RULE = "#53636A";
const INK = "#141F26";

function Tick() {
  return (
    <span
      aria-hidden="true"
      className="inline-block h-[2px] w-6 shrink-0 bg-[var(--primary)]"
    />
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-[10px] font-[Inter,sans-serif] text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[0.02em] text-[var(--foreground)]">
      <Tick />
      {children}
    </p>
  );
}

function PrimaryButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-[48px] items-center justify-center rounded-[4px] border border-[var(--primary)] bg-[var(--primary)] px-5 py-3 font-[Inter,sans-serif] text-[clamp(14px,1.1vw,16px)] leading-[1.25] font-bold text-[var(--primary-foreground)] transition-colors duration-150 hover:bg-[var(--foreground)] hover:text-[var(--background)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)] motion-reduce:transition-none"
    >
      {children}
    </Link>
  );
}

function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-[44px] items-center font-[Inter,sans-serif] text-[clamp(14px,1.1vw,16px)] leading-[1.45] font-semibold text-[var(--primary)] underline decoration-1 underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)]"
    >
      {children}
    </Link>
  );
}

const ROOM_SVG = (
  <svg viewBox="0 0 600 450" aria-hidden="true" focusable="false" fill="none" className="h-full w-full">
    <path d="M32 80H568M32 370H568" stroke={RULE} />
    <path d="M76 340V110H524V340H76Z" fill={INK} stroke="#A2A6A0" />
    <path d="M76 110H524V129H76Z" fill="#334650" />
    <path d="M148 129L119 298H233L204 129M382 129L350 298H470L438 129" fill="#E8A27C" opacity=".15" />
    <path d="M162 130H190M396 130H424" stroke="#E8A27C" strokeWidth="4" />
    <path d="M278 172H460V286H278ZM369 172V286M278 229H460" stroke="#728992" />
    <path
      d="M111 333V307H130V287H252V307H269V333H111ZM126 333V340M254 333V340M324 330H424M341 330V340M407 330V340"
      fill="#22323D"
      stroke="#B4A79A"
    />
    <path d="M76 350V361M524 350V361M76 356H524" stroke="#728992" />
  </svg>
);

export function ServiceAreaTemplate({ data }: { data: ServiceAreaData }) {
  const view: CptView = readCptView(data);

  const hero = view.hero;
  const cta = view.cta;
  const process = view.process;
  const parentArea = view.parentArea;
  const availableServices = view.availableServices;
  const relatedLinks = view.relatedLinks;
  const features = view.features;
  const faqs = view.faqs;

  const heroHeadline = hero?.headline || view.title;
  const heroSub = hero?.subheadline || "";
  const heroCtaText = hero?.ctaText || "Schedule Free Estimate";
  const heroCtaLink = hero?.ctaLink || "/contact";

  const ctaHeadline = cta?.headline || "";
  const ctaDescription = cta?.description || "";
  const ctaButtonText = cta?.buttonText || "";
  const ctaButtonLink = cta?.buttonLink || "/contact";

  const headerRef = useRef<HTMLDivElement | null>(null);
  const [headerH, setHeaderH] = useState(0);

  useEffect(() => {
    const el = headerRef.current?.parentElement?.querySelector<HTMLElement>(":scope > header") ?? null;
    if (!el) return;
    const update = () => setHeaderH(el.offsetHeight);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const heroMinStyle = headerH > 0 ? { minHeight: `calc(100svh - ${headerH}px)` } : undefined;

  const firstEyebrow = view.seo?.firstH2 || "";

  return (
    <div className="flex min-h-screen flex-1 flex-col bg-[var(--background)] text-[var(--foreground)]">
      {/* 1. HERO */}
      <section
        ref={headerRef}
        style={heroMinStyle}
        className="bg-[var(--background)] py-10 lg:py-[clamp(40px,3.33333vw,64px)] lg:[padding-block-start:24px] [@media(min-width:1024px)and(max-width:1280px)]:pt-6"
      >
        <div className="mx-auto w-full max-w-[1280px] border-box px-6 md:px-12">
          <div className="grid items-center gap-7 lg:grid-cols-[520px_minmax(0,1fr)] lg:gap-16">
            <div className="flex flex-col gap-4">
              <Label>{view.category || "Service Area"}</Label>
              <h1
                className="font-[Plus_Jakarta_Sans,sans-serif] text-[clamp(36px,5.2vw,72px)] leading-[1.04] font-extrabold tracking-[-0.045em] text-[var(--foreground)] [text-wrap:balance] max-w-[12ch]"
                style={{ textWrap: "balance" } as React.CSSProperties}
              >
                {heroHeadline}
              </h1>
              {heroSub ? (
                <p className="mt-3 max-w-[37ch] font-[Inter,sans-serif] text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[var(--muted-foreground)]">
                  {heroSub}
                </p>
              ) : null}
              <div className="mt-7 flex">
                <PrimaryButton href={heroCtaLink}>{heroCtaText}</PrimaryButton>
              </div>
            </div>
            <div
              className="aspect-[16/9] w-full overflow-hidden rounded-[4px] border border-[#53636A] bg-[#1B2932] lg:aspect-[4/3]"
              aria-hidden="true"
            >
              {ROOM_SVG}
            </div>
          </div>
        </div>
      </section>

      {/* 2. CATALOG: two-bay service schedule */}
      <section className="border-t border-[#53636A] bg-[var(--surface)] py-10 lg:py-[clamp(40px,3.33333vw,64px)]">
        <div className="mx-auto w-full max-w-[1280px] px-6 md:px-12">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <Label>{firstEyebrow || "Offerings"}</Label>
              <h2 className="mt-3 max-w-[23ch] font-[Plus_Jakarta_Sans,sans-serif] text-[clamp(28px,3.4vw,48px)] leading-[1.12] font-extrabold tracking-[-0.035em] text-[var(--foreground)]">
                Electrical upgrades, installations, and repairs
              </h2>
            </div>
            {availableServices.length > 0 ? (
              <div className="md:pb-1">
                <TextLink href={availableServices[0]!.href}>{availableServices[0]!.label}</TextLink>
              </div>
            ) : null}
          </div>

          <div className="mt-7 grid grid-cols-1 overflow-hidden rounded-[4px] border border-[#53636A] md:grid-cols-2 md:grid-cols-[repeat(2,minmax(0,1fr))]">
            <div className="border-b border-[#53636A] p-4 md:border-b-0 md:border-r md:p-6">
              <div className="mb-2 rounded-[4px] bg-[#22323D] px-3.5 py-3">
                <h3 className="font-[Plus_Jakarta_Sans,sans-serif] text-[clamp(20px,2vw,26px)] leading-[1.22] font-bold tracking-[-0.02em] text-[var(--foreground)]">
                  Upgrades and installations
                </h3>
              </div>
              <ul className="m-0 list-none p-0">
                {["Electrical panel upgrades", "EV charger installation", "Recessed lighting", "Whole-home surge protection", "Ceiling fan mounting"].map(
                  (item: string, i: number) => (
                    <li
                      key={item}
                      className={`flex min-h-[52px] items-center px-3.5 py-2.5 font-[Inter,sans-serif] text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[var(--foreground)] max-w-[60ch] ${
                        i < 4 ? "border-b border-[#53636A]" : ""
                      }`}
                    >
                      {item}
                    </li>
                  ),
                )}
              </ul>
            </div>
            <div className="p-4 md:p-6">
              <div className="mb-2 rounded-[4px] bg-[#22323D] px-3.5 py-3">
                <h3 className="font-[Plus_Jakarta_Sans,sans-serif] text-[clamp(20px,2vw,26px)] leading-[1.22] font-bold tracking-[-0.02em] text-[var(--foreground)]">
                  Repairs and troubleshooting
                </h3>
              </div>
              <ul className="m-0 list-none p-0">
                {["Outlet and switch repair", "Emergency troubleshooting"].map((item: string, i: number, arr: string[]) => (
                  <li
                    key={item}
                    className={`flex min-h-[52px] items-center px-3.5 py-2.5 font-[Inter,sans-serif] text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[var(--foreground)] max-w-[60ch] ${
                      i < arr.length - 1 ? "border-b border-[#53636A]" : ""
                    }`}
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 px-3.5 font-[Inter,sans-serif] text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[var(--muted-foreground)]">
                For urgent problems, call{" "}
                <a href="tel:+15125550194" className="text-[var(--primary)] underline decoration-1 underline-offset-4 hover:decoration-2">
                  (512) 555-0194
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Render every CMS section as its own band */}
      {view.sections.map((section: CptView["sections"][number], i: number) => {
        const paragraphs = Array.isArray(section.paragraphs) ? section.paragraphs : [];
        const bullets = Array.isArray(section.bullets) ? section.bullets : [];
        const stats = Array.isArray(section.stats) ? section.stats : [];
        const tableHeaders = section.table?.headers ?? [];
        const tableRows = section.table?.rows ?? [];
        const eyebrow = i === 0 && firstEyebrow ? firstEyebrow : section.eyebrow;
        return (
          <section
            key={section.id || `section-${i}`}
            className={`border-t border-[#53636A] py-10 lg:py-[clamp(40px,3.33333vw,64px)] ${
              i % 2 === 1 ? "bg-[#22323D]" : "bg-[var(--surface)]"
            }`}
          >
            <div className="mx-auto w-full max-w-[1280px] px-6 md:px-12">
              <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,544px)_minmax(0,1fr)] lg:gap-20">
                <div>
                  {eyebrow ? <Label>{eyebrow}</Label> : null}
                  <h2
                    className="mt-3 max-w-[17ch] font-[Plus_Jakarta_Sans,sans-serif] text-[clamp(28px,3.4vw,48px)] leading-[1.12] font-extrabold tracking-[-0.035em] text-[var(--foreground)]"
                    style={{ textWrap: "balance" } as React.CSSProperties}
                  >
                    {section.heading}
                  </h2>
                  {paragraphs.map((p: string, pi: number) => (
                    <p
                      key={pi}
                      className={`font-[Inter,sans-serif] text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[var(--muted-foreground)] max-w-[46ch] ${
                        pi === 0 ? "mt-4" : "mt-2"
                      }`}
                    >
                      {p}
                    </p>
                  ))}
                  {bullets.length > 0 ? (
                    <ul className="mt-4 list-none space-y-2 p-0">
                      {bullets.map((b: string, bi: number) => (
                        <li key={bi} className="flex items-start gap-3 font-[Inter,sans-serif] text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[var(--foreground)]">
                          <Tick />
                          <span className="max-w-[46ch]">{b}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {stats.length > 0 ? (
                    <dl className="mt-6 grid grid-cols-2 gap-4">
                      {stats.map((s: CptView["sections"][number]["stats"][number], si: number) => (
                        <div key={si}>
                          <dt className="sr-only">{s.label}</dt>
                          <dd className="m-0 font-[Plus_Jakarta_Sans,sans-serif] text-[clamp(24px,3vw,36px)] font-extrabold tabular-nums text-[var(--primary)]">{s.value}</dd>
                          <dd className="m-0 font-[Inter,sans-serif] text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold text-[var(--muted-foreground)]">{s.label}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}
                  {tableHeaders.length > 0 && tableRows.length > 0 ? (
                    <div className="mt-6 overflow-x-auto rounded-[4px] border border-[#53636A]">
                      <table className="w-full border-collapse text-left">
                        <thead>
                          <tr className="bg-[#22323D]">
                            {tableHeaders.map((h: string, hi: number) => (
                              <th key={hi} className="px-4 py-3 font-[Inter,sans-serif] text-[clamp(13px,1vw,14px)] font-semibold text-[var(--foreground)]">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {tableRows.map((row: string[], ri: number) => (
                            <tr key={ri} className="border-t border-[#53636A]">
                              {row.map((cell: string, ci: number) => (
                                <td key={ci} className="px-4 py-3 font-[Inter,sans-serif] text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[var(--foreground)]">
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
                  <div className="aspect-[4/3] overflow-hidden rounded-[4px] border border-[#53636A]">
                    <img
                      src={section.imageUrl}
                      alt={section.imageAlt || section.heading}
                      loading="eager"
                      decoding="sync"
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="hidden lg:block" aria-hidden="true" />
                )}
              </div>
            </div>
          </section>
        );
      })}

      {/* features */}
      {features.length > 0 ? (
        <section className="border-t border-[#53636A] bg-[var(--surface)] py-10 lg:py-[clamp(40px,3.33333vw,64px)]">
          <div className="mx-auto w-full max-w-[1280px] px-6 md:px-12">
            <Label>What sets us apart</Label>
            <div className="mt-7 grid gap-6 md:grid-cols-2">
              {features.map((f: CptView["features"][number], fi: number) => (
                <div key={fi} className="rounded-[4px] border border-[#53636A] bg-[#22323D] p-6">
                  <h3 className="font-[Plus_Jakarta_Sans,sans-serif] text-[clamp(20px,2vw,26px)] leading-[1.22] font-bold tracking-[-0.02em] text-[var(--foreground)]">
                    {f.title}
                  </h3>
                  <p className="mt-3 max-w-[46ch] font-[Inter,sans-serif] text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[var(--muted-foreground)]">
                    {f.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* process */}
      {process && process.steps.length > 0 ? (
        <section className="border-t border-[#53636A] bg-[#22323D] py-10 lg:py-[clamp(40px,3.33333vw,64px)]">
          <div className="mx-auto w-full max-w-[1280px] px-6 md:px-12">
            <Label>Process</Label>
            <h2 className="mt-3 max-w-[23ch] font-[Plus_Jakarta_Sans,sans-serif] text-[clamp(28px,3.4vw,48px)] leading-[1.12] font-extrabold tracking-[-0.035em] text-[var(--foreground)]">
              {process.heading}
            </h2>
            <ol className="mt-7 list-none space-y-4 p-0">
              {process.steps.map((s: CptView["process"]["steps"][number], si: number) => (
                <li key={si} className="flex items-start gap-4 rounded-[4px] border border-[#53636A] bg-[var(--surface)] p-5">
                  <span className="font-[Plus_Jakarta_Sans,sans-serif] text-[clamp(20px,2vw,26px)] font-extrabold tabular-nums text-[var(--primary)]">
                    {si + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-[Plus_Jakarta_Sans,sans-serif] text-[clamp(20px,2vw,26px)] leading-[1.22] font-bold tracking-[-0.02em] text-[var(--foreground)]">
                      {s.title}
                    </h3>
                    <p className="mt-2 max-w-[60ch] font-[Inter,sans-serif] text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[var(--muted-foreground)]">
                      {s.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      {/* 3. EDITORIAL: estimate note + always-open Q&A panel */}
      <section className="border-t border-[#53636A] bg-[#22323D] py-10 lg:py-[clamp(40px,3.33333vw,64px)]">
        <div className="mx-auto w-full max-w-[1280px] px-6 md:px-12">
          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,544px)_minmax(0,560px)] lg:gap-20">
            <div>
              <Label>Estimates</Label>
              <h2 className="mt-3 max-w-[17ch] font-[Plus_Jakarta_Sans,sans-serif] text-[clamp(28px,3.4vw,48px)] leading-[1.12] font-extrabold tracking-[-0.035em] text-[var(--foreground)]">
                Tell us what you want installed, upgraded or repaired.
              </h2>
              <p className="mt-4 max-w-[46ch] font-[Inter,sans-serif] text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[var(--muted-foreground)]">
                Equipment, existing wiring and access can affect the price. Every estimate is free and comes with no obligation.
              </p>
              <div className="mt-4">
                <TextLink href="/contact">Request an estimate</TextLink>
              </div>
            </div>
            <div className="rounded-[4px] border border-[#53636A] bg-[var(--surface)] p-5 lg:p-7">
              <h3 className="max-w-[27ch] font-[Plus_Jakarta_Sans,sans-serif] text-[clamp(20px,2vw,26px)] leading-[1.22] font-bold tracking-[-0.02em] text-[var(--foreground)]">
                Can I request an estimate for a small business?
              </h3>
              <div className="mt-4 border-t border-[#53636A] pt-4">
                <p className="max-w-[46ch] font-[Inter,sans-serif] text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[var(--muted-foreground)]">
                  Yes. Brightline handles electrical work for homes and small businesses across the area.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      {faqs.length > 0 ? (
        <section className="border-t border-[#53636A] bg-[var(--surface)] py-10 lg:py-[clamp(40px,3.33333vw,64px)]">
          <div className="mx-auto w-full max-w-[1280px] px-6 md:px-12">
            <Label>Questions</Label>
            <h2 className="mt-3 font-[Plus_Jakarta_Sans,sans-serif] text-[clamp(28px,3.4vw,48px)] leading-[1.12] font-extrabold tracking-[-0.035em] text-[var(--foreground)]">
              Common questions
            </h2>
            <div className="mt-7 grid gap-4 md:grid-cols-2">
              {faqs.map((f: CptView["faqs"][number], fi: number) => (
                <div key={fi} className="rounded-[4px] border border-[#53636A] p-5">
                  <h3 className="font-[Plus_Jakarta_Sans,sans-serif] text-[clamp(20px,2vw,26px)] leading-[1.22] font-bold tracking-[-0.02em] text-[var(--foreground)]">
                    {f.question}
                  </h3>
                  <p className="mt-3 max-w-[46ch] font-[Inter,sans-serif] text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[var(--muted-foreground)]">
                    {f.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* related links */}
      {relatedLinks.length > 0 ? (
        <section className="border-t border-[#53636A] bg-[#22323D] py-10 lg:py-[clamp(40px,3.33333vw,64px)]">
          <div className="mx-auto w-full max-w-[1280px] px-6 md:px-12">
            <Label>Nearby areas</Label>
            <ul className="mt-5 flex list-none flex-wrap gap-x-6 gap-y-2 p-0">
              {relatedLinks.map((l: CptView["relatedLinks"][number], li: number) => (
                <li key={li}>
                  <TextLink href={l.href}>{l.label}</TextLink>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* Related service areas feed */}
      <section className="border-t border-[#53636A] bg-[var(--surface)] py-10 lg:py-[clamp(40px,3.33333vw,64px)]">
        <div className="mx-auto w-full max-w-[1280px] px-6 md:px-12">
          <Label>More service areas</Label>
          <h2 className="mt-3 font-[Plus_Jakarta_Sans,sans-serif] text-[clamp(28px,3.4vw,48px)] leading-[1.12] font-extrabold tracking-[-0.035em] text-[var(--foreground)]">
            Where else we work
          </h2>
          <div className="mt-7">
            <DynamicPostFeed postTypeSlug="service-areas" contextual={{ currentSlug: view.slug, tags: view.tags }} limit={3} />
          </div>
        </div>
      </section>

      {/* 4. CTA ink band */}
      {ctaHeadline ? (
        <section className="border-t border-[#53636A] bg-[var(--background)] py-10 lg:py-[clamp(40px,3.33333vw,64px)]">
          <div className="mx-auto w-full max-w-[1280px] px-6 md:px-12">
            <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-12">
              <div className="border-l-2 border-[var(--primary)] pl-[14px] lg:pl-[22px]">
                <h2
                  className="max-w-[26ch] font-[Plus_Jakarta_Sans,sans-serif] text-[clamp(28px,3.4vw,48px)] leading-[1.12] font-extrabold tracking-[-0.035em] text-[var(--foreground)]"
                  style={{ textWrap: "balance" } as React.CSSProperties}
                >
                  {ctaHeadline}
                </h2>
                {ctaDescription ? (
                  <p className="mt-2.5 max-w-[52ch] font-[Inter,sans-serif] text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[var(--muted-foreground)]">
                    {ctaDescription}
                  </p>
                ) : null}
              </div>
              <div className="flex lg:justify-end">
                <PrimaryButton href={ctaButtonLink || "/contact"}>
                  {ctaButtonText || heroCtaText}
                </PrimaryButton>
              </div>
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}

export default ServiceAreaTemplate;

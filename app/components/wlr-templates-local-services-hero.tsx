import Link from "next/link";

export default function WlrTemplatesLocalServicesHero() {
  return (
    <section
      data-analytics-section="hero"
      className="bg-[#182229] text-[#F6F0E7]"
      style={{ paddingBlock: "clamp(40px,3.33333vw,64px)" }}
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-12">
        <div
          className="grid grid-cols-1 gap-7 md:min-h-[calc(100svh-80px)] md:grid-cols-[minmax(0,512fr)_minmax(0,616fr)] md:items-center md:gap-14 md:pt-6"
        >
          {/* Copy column */}
          <div className="min-w-0 md:max-w-[512px]">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="inline-block h-[2px] w-6 bg-[#E3A786]" />
              <p className="font-sans text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[.02em] text-[#E3A786]">
                Electrical services
              </p>
            </div>
            <h1
              className="mt-4 font-heading text-balance text-[clamp(36px,5.2vw,72px)] leading-[1.04] font-extrabold tracking-[-.045em] text-[#F6F0E7]"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Panel Upgrades in Austin
            </h1>
            <p
              className="mt-5 max-w-[38ch] font-sans text-[clamp(16px,1.25vw,18px)] leading-[1.6] font-normal text-[#F6F0E7]"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              Electrical panel upgrades for Austin homes.
            </p>
            <div className="mt-7">
              <button
                type="button"
                data-open-quote="Panel Upgrades in Austin"
                data-quote-mode="quote"
                data-track-label="hero_request_estimate"
                className="inline-flex min-h-[48px] items-center justify-center rounded-[4px] border border-transparent bg-[#D99A76] px-5 py-3 font-sans text-[clamp(14px,1.1vw,16px)] leading-[1.4] font-bold text-white transition-colors duration-200 hover:bg-[#F6F0E7] hover:text-[#171D22] focus-visible:ring-2 focus-visible:ring-[#F6F0E7] focus-visible:ring-offset-4 focus-visible:ring-offset-[#182229] motion-reduce:transition-none"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Request an Estimate
              </button>
            </div>
          </div>

          {/* Figure column */}
          <figure className="m-0 min-w-0">
            <div
              className="grid aspect-[16/9] place-items-center overflow-hidden rounded-[4px] border border-[#52616A] bg-[#182229] md:aspect-[4/3]"
              style={{ backgroundColor: "var(--surface, #182229)" }}
            >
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
            </div>
            <figcaption
              className="mt-2.5 text-left font-sans text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[.02em] text-[#F6F0E7]"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              Panel illustration
            </figcaption>
          </figure>
        </div>
      </div>
      {/* Navigation fallback for environments without the shared dialog */}
      <noscript>
        <Link href="/contact" className="underline">
          Request an Estimate
        </Link>
      </noscript>
    </section>
  );
}

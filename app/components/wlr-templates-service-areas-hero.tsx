import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wlr Templates/Service Areas | Brightline Electrical Co.",
  description:
    "Discover wlr templates/service areas with Brightline Electrical Co.. Featuring verified standards and dedicated client care in Austin. Call us now.",
};

export default function WlrTemplatesServiceAreasHero() {
  return (
    <section
      data-analytics-section="hero"
      className="bg-[#141F26] text-[#F4EEE6]"
      style={{ paddingBlock: "clamp(40px,3.33333vw,64px)" }}
    >
      <div
        className="mx-auto max-w-[1280px]"
        style={{ paddingInline: "clamp(24px,3.33vw,48px)" }}
      >
        <div className="grid min-w-0 grid-cols-1 items-center gap-7 md:grid-cols-[minmax(0,13fr)_minmax(0,15fr)] md:gap-[clamp(32px,4.45vw,64px)]">
          {/* Copy column */}
          <div className="min-w-0">
            <p className="flex items-center gap-[10px] font-sans text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[.02em] text-[#E8A27C]">
              <span
                aria-hidden="true"
                className="inline-block h-[2px] w-6 bg-[#E8A27C]"
              />
              Electrical service area
            </p>
            <h1
              className="mt-4 max-w-[12ch] font-heading text-[clamp(36px,5.2vw,72px)] leading-[1.04] font-extrabold tracking-[-.045em] text-balance text-[#F4EEE6]"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Residential in Austin
            </h1>
            <p className="mt-5 max-w-[37ch] font-sans text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[#F4EEE6]/85">
              Electrical work for homes and small businesses in Austin, TX.
            </p>
            <div className="mt-7">
              <button
                type="button"
                data-open-quote="Residential electrical work in Austin"
                data-quote-mode="quote"
                aria-haspopup="dialog"
                data-track-label="hero_request_estimate"
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[4px] border border-[#E8A27C] bg-[#E8A27C] px-5 py-3 font-sans text-[clamp(14px,1.1vw,16px)] leading-[1.25] font-bold text-white transition-colors hover:bg-[#181511] hover:text-[#F4EEE6] focus-visible:ring-2 focus-visible:ring-[#F4EEE6] focus-visible:ring-offset-4 focus-visible:ring-offset-[#141F26] motion-reduce:transition-none md:w-auto"
              >
                Request an estimate
              </button>
            </div>
          </div>

          {/* Architectural elevation drawing */}
          <div className="min-w-0">
            <div
              className="mx-auto w-full max-w-[600px] rounded-[4px] border border-[#53636A] bg-[#1B2932]"
              style={{ aspectRatio: "600 / 450" }}
            >
              <svg
                viewBox="0 0 600 450"
                aria-hidden="true"
                focusable="false"
                fill="none"
                className="h-full w-full"
              >
                <path d="M32 80H568M32 370H568" stroke="#53636A" />
                <path
                  d="M76 340V110H524V340H76Z"
                  fill="#141F26"
                  stroke="#A2A6A0"
                />
                <path d="M76 110H524V129H76Z" fill="#334650" />
                <path
                  d="M148 129L119 298H233L204 129M382 129L350 298H470L438 129"
                  fill="#E8A27C"
                  opacity=".15"
                />
                <path
                  d="M162 130H190M396 130H424"
                  stroke="#E8A27C"
                  strokeWidth="4"
                />
                <path
                  d="M278 172H460V286H278ZM369 172V286M278 229H460"
                  stroke="#728992"
                />
                <path
                  d="M111 333V307H130V287H252V307H269V333H111ZM126 333V340M254 333V340M324 330H424M341 330V340M407 330V340"
                  fill="#22323D"
                  stroke="#B4A79A"
                />
                <path
                  d="M76 350V361M524 350V361M76 356H524"
                  stroke="#728992"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

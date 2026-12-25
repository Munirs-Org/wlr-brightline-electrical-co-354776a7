import Link from "next/link";

export default function EmergencyElectricalRepairCta() {
  return (
    <section
      aria-labelledby="urgent-call-heading"
      className="w-full border-t border-[var(--primary)] bg-[#0E171D] text-[#F8F1E7]"
      style={{ paddingBlock: "clamp(40px,3.33333vw,64px)" }}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid min-w-0 grid-cols-1 gap-5 min-[1100px]:grid-cols-[minmax(0,680fr)_minmax(0,456fr)] min-[1100px]:items-center min-[1100px]:gap-12">
          <div className="min-w-0 flex flex-col gap-2.5">
            <h2
              id="urgent-call-heading"
              className="font-heading max-w-[23ch] text-[clamp(28px,3.4vw,48px)] font-[750] leading-[1.12] tracking-[-.035em] text-balance"
            >
              Call about an urgent electrical issue
            </h2>
            <p className="font-sans max-w-[52ch] text-[clamp(16px,1.25vw,18px)] leading-[1.6]">
              For other electrical work, contact Brightline online.
            </p>
          </div>
          <div className="min-w-0 grid grid-cols-1 gap-2.5 min-[1100px]:inline-flex min-[1100px]:flex-wrap min-[1100px]:justify-end min-[1100px]:items-center min-[1100px]:gap-3 min-[1100px]:max-w-full min-[1100px]:w-max">
            <a
              href="tel:+15125550194"
              data-track-label="phone_call"
              className="inline-flex min-h-[52px] items-center justify-center rounded-[4px] border border-[var(--primary)] bg-[var(--primary)] px-4 py-3 font-sans text-[clamp(14px,1.1vw,16px)] font-bold leading-[1.3] tabular-nums text-[var(--primary-foreground)] hover:bg-[#F8F1E7] hover:text-[#101820] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F1E7] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0E171D]"
            >
              Call (512) 555-0194
            </a>
            <Link
              href="/contact"
              data-track-label="cta_contact"
              className="inline-flex min-h-[52px] items-center justify-center rounded-[4px] border border-[var(--primary)] bg-transparent px-4 py-3 font-sans text-[clamp(14px,1.1vw,16px)] font-bold leading-[1.3] text-[#F8F1E7] underline decoration-1 underline-offset-4 hover:decoration-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F1E7] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0E171D]"
            >
              Contact Brightline
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

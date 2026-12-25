import Link from "next/link";

export default function WlrTemplatesLocalServicesServiceDetails() {
  return (
    <section
      id="estimate-details"
      aria-labelledby="estimate-details-heading"
      className="border-t border-[#52616A] bg-[#182229] text-[#eaf0f5]"
    >
      <div className="mx-auto max-w-7xl px-6 py-[clamp(40px,3.33333vw,64px)] md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,512fr)_minmax(0,616fr)] md:items-start md:gap-14">
          {/* Main details: first in DOM, right cell on desktop */}
          <div className="min-w-0 md:col-start-2 md:row-start-1">
            <div className="flex items-center gap-[10px]">
              <span aria-hidden="true" className="inline-block h-[2px] w-6 bg-[#c97a4a]" />
              <p className="font-sans text-[clamp(13px,1vw,14px)] font-semibold leading-[1.45] tracking-[.02em] text-[#eaf0f5]">
                Estimate details
              </p>
            </div>
            <h2
              id="estimate-details-heading"
              className="mt-3 max-w-[16ch] font-heading text-balance text-[clamp(28px,3.4vw,48px)] font-[750] leading-[1.12] tracking-[-.035em] text-[#eaf0f5]"
            >
              What affects the estimate?
            </h2>
            <p className="mt-4 max-w-[39ch] font-sans text-[clamp(16px,1.25vw,18px)] font-normal leading-[1.6] text-[#eaf0f5]">
              Equipment, existing wiring, and access can affect the price.
            </p>
          </div>

          {/* Urgent-service note: left cell on desktop, below the details on mobile */}
          <aside
            className="min-w-0 self-start rounded-[4px] border border-[#52616A] bg-[#202d39] p-4 md:col-start-1 md:row-start-1 md:p-6"
            style={{ borderInlineStartColor: "#c97a4a" }}
          >
            <h3 className="font-heading text-[clamp(20px,2vw,26px)] font-bold leading-[1.22] tracking-[-.02em] text-[#eaf0f5]">
              What if it&rsquo;s urgent?
            </h3>
            <p className="mt-2 max-w-[40ch] font-sans text-[clamp(16px,1.25vw,18px)] font-normal leading-[1.6] text-[#eaf0f5]">
              Brightline provides emergency troubleshooting.
            </p>
            <Link
              href="/emergency-electrical-repair"
              className="mt-2 inline-flex min-h-[44px] items-center font-sans text-[clamp(13px,1vw,14px)] font-semibold leading-[1.45] tracking-[.02em] text-[#eaf0f5] underline decoration-1 underline-offset-4 hover:decoration-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c97a4a] focus-visible:outline-offset-4 motion-reduce:transition-none"
            >
              View emergency electrical repair
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}

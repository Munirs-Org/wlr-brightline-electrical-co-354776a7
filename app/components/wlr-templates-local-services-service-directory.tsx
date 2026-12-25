import Link from "next/link";

type DirectoryItem = {
  title: string;
  body?: string;
  href?: string;
};

const items: DirectoryItem[] = [
  {
    title: "Electrical panel upgrades",
    body: "Replace an aging panel with a modern, code-compliant service sized for today's loads.",
    href: "/electrical-services/panel-upgrades",
  },
  {
    title: "Whole-home surge protection",
    body: "Protect electronics and appliances at the panel with layered surge suppression.",
    href: "/electrical-services/whole-home-surge-protection",
  },
];

export default function WlrTemplatesLocalServicesServiceDirectory() {
  return (
    <section
      id="service-offerings"
      data-analytics-section="service_directory"
      className="w-full border-t border-[#52616A] bg-[#202D36] py-[clamp(40px,3.33333vw,64px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-[minmax(0,328fr)_minmax(0,800fr)] md:items-start md:gap-14">
          {/* Introduction rail */}
          <div className="min-w-0">
            <p className="flex items-center gap-[10px] font-sans text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[.02em] text-[#eaf0f5]">
              <span
                aria-hidden="true"
                className="inline-block h-[2px] w-6 bg-[#c97a4a]"
              />
              Offerings
            </p>
            <h2 className="mt-3 max-w-[328px] font-heading text-balance text-[clamp(28px,3.4vw,48px)] leading-[1.12] font-[750] tracking-[-.035em] text-[#eaf0f5]">
              Panels and surge protection
            </h2>
            <Link
              href="/electrical-services"
              data-track-label="service_directory_view_all"
              className="mt-[18px] inline-flex min-h-[44px] items-center font-sans text-[clamp(14px,1.1vw,16px)] leading-[1.45] font-semibold text-[#eaf0f5] underline decoration-[1px] underline-offset-4 hover:decoration-[2px] focus-visible:ring-2 focus-visible:ring-[#c97a4a] focus-visible:ring-offset-4 focus-visible:ring-offset-[#202D36] motion-reduce:transition-none"
            >
              View all electrical services
            </Link>
          </div>

          {/* Continuous ruled directory */}
          <ul
            className="m-0 min-w-0 list-none rounded-[4px] border border-[#52616A] bg-[#101820] p-0"
            aria-label="Panels and surge protection services"
          >
            {items.map((item, index) => {
              const row = (
                <>
                  <span
                    aria-hidden="true"
                    className={
                      index === 0
                        ? "mt-[10px] block h-1.5 w-1.5 shrink-0 rounded-full bg-[#c97a4a]"
                        : "mt-[10px] block h-1.5 w-1.5 shrink-0 rounded-full border border-[#c97a4a]"
                    }
                  />
                  <span className="min-w-0">
                    <span className="block font-heading text-[clamp(20px,2vw,26px)] leading-[1.22] font-bold tracking-[-.02em] text-[#eaf0f5] underline decoration-[1px] underline-offset-4 group-hover:decoration-[2px] [overflow-wrap:anywhere]">
                      {item.title}
                    </span>
                    {item.body ? (
                      <span className="mt-1.5 block max-w-[60ch] font-sans text-[clamp(16px,1.25vw,18px)] leading-[1.6] font-normal text-[#b9c5cf]">
                        {item.body}
                      </span>
                    ) : null}
                  </span>
                </>
              );

              return (
                <li
                  key={item.title}
                  className={
                    index === 0
                      ? "border-b border-[#52616A]"
                      : "border-t border-[#52616A]"
                  }
                >
                  {item.href ? (
                    <Link
                      href={item.href}
                      data-track-action="service_click"
                      data-track-label={`service_${item.title
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")
                        .replace(/^-|-$/g, "")}`}
                      className="group grid min-h-[44px] grid-cols-[8px_minmax(0,1fr)] items-start gap-4 px-6 py-[22px] hover:bg-[#202d39] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#c97a4a] motion-reduce:transition-none md:gap-4"
                    >
                      {row}
                    </Link>
                  ) : (
                    <div className="grid min-h-[44px] grid-cols-[8px_minmax(0,1fr)] items-start gap-3 px-4 py-4 md:gap-4 md:px-6 md:py-[22px]">
                      {row}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

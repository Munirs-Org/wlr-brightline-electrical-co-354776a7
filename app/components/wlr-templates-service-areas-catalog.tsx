import Link from "next/link";

type Row = { title: string; href?: string };

const upgrades: Row[] = [
  { title: "Electrical panel upgrades" },
  { title: "EV charger installation", href: "/electrical-services/ev-charger-installation" },
  { title: "Recessed lighting", href: "/electrical-services/recessed-lighting" },
  { title: "Whole-home surge protection" },
  { title: "Ceiling fan mounting" },
];

const repairs: Row[] = [
  { title: "Outlet and switch repair" },
  { title: "Emergency troubleshooting", href: "/emergency-electrical-repair" },
];

function ScheduleRow({ row, last }: { row: Row; last?: boolean }) {
  const rowClasses = `min-h-[52px] px-3.5 py-2.5 text-[clamp(16px,1.25vw,18px)] leading-[1.6] max-w-[60ch] min-w-0${
    last ? "" : " border-b border-[#2c3b49]"
  }`;
  if (row.href) {
    return (
      <li className="list-none">
        <Link
          href={row.href}
          data-track-action="service_click"
          data-track-label={`service_${row.href.split("/").pop()}`}
          className={`block w-full font-medium text-[#eaf0f5] underline underline-offset-4 decoration-[1px] hover:decoration-[2px] hover:bg-[#202d39] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c97a4a] focus-visible:ring-offset-4 focus-visible:ring-offset-[#18222c] ${rowClasses}`}
        >
          {row.title}
        </Link>
      </li>
    );
  }
  return (
    <li className={`list-none text-[#eaf0f5] ${rowClasses}`}>{row.title}</li>
  );
}

function Bay({ label, rows }: { label: string; rows: Row[] }) {
  return (
    <div className="min-w-0 p-6 md:p-6">
      <div className="mb-2 rounded-[4px] bg-[#202d39] px-3.5 py-3">
        <h3 className="font-heading text-[clamp(20px,2vw,26px)] leading-[1.22] font-bold tracking-[-.02em] text-[#eaf0f5]">
          {label}
        </h3>
      </div>
      <ul className="m-0 p-0">
        {rows.map((row, i) => (
          <ScheduleRow key={row.title} row={row} last={i === rows.length - 1} />
        ))}
      </ul>
    </div>
  );
}

export default function WlrTemplatesServiceAreasCatalog() {
  return (
    <section
      id="area-service-schedule"
      data-analytics-section="area-service-schedule"
      className="w-full border-t border-[#2c3b49] bg-[#18222c] py-[clamp(40px,3.33333vw,64px)] text-[#eaf0f5]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* Heading rail */}
        <div className="flex flex-col items-start gap-3 md:flex-row md:items-end md:justify-between">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-2.5 font-sans text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[.02em] text-[#eaf0f5] before:inline-block before:h-[2px] before:w-6 before:bg-[#c97a4a]">
              Offerings
            </p>
            <h2 className="mt-3 font-heading text-[clamp(28px,3.4vw,48px)] leading-[1.12] font-[750] tracking-[-.035em] text-balance max-w-[23ch] text-[#eaf0f5]">
              Electrical services in Austin
            </h2>
          </div>
          <Link
            href="/electrical-services"
            data-track-label="catalog_view_all_services"
            className="inline-flex min-h-[44px] items-center font-sans text-[clamp(14px,1.1vw,16px)] leading-[1.45] font-[650] text-[#eaf0f5] underline underline-offset-4 decoration-[1px] hover:decoration-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c97a4a] focus-visible:ring-offset-4 focus-visible:ring-offset-[#18222c]"
          >
            View all electrical services
          </Link>
        </div>

        {/* Two-bay schedule */}
        <div className="mt-7 grid grid-cols-1 gap-0 rounded-[4px] border border-[#2c3b49] md:grid-cols-[repeat(2,minmax(0,1fr))]">
          <div className="min-w-0 border-b border-[#2c3b49] md:border-b-0 md:border-r">
            <Bay label="Upgrades and installations" rows={upgrades} />
          </div>
          <div className="min-w-0">
            <Bay label="Repairs and troubleshooting" rows={repairs} />
          </div>
        </div>
      </div>
    </section>
  );
}

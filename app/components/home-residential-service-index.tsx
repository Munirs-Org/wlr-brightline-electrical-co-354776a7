import Link from "next/link";
import {
  GeneratedImage_a53_home__features_1,
  GeneratedImage_a53_home__features_2,
} from "../../components/generated-assets";

type ServiceItem = {
  title: string;
  href?: string;
};

const services: ServiceItem[] = [
  { title: "Electrical panel upgrades" },
  { title: "EV charger installation", href: "/electrical-services/ev-charger-installation" },
  { title: "Recessed lighting", href: "/electrical-services/recessed-lighting" },
  { title: "Whole-home surge protection" },
  { title: "Ceiling fan mounting" },
  { title: "Outlet and switch repair" },
  { title: "Emergency troubleshooting", href: "/emergency-electrical-repair" },
];

export default function HomeResidentialServiceIndex() {
  return (
    <section
      id="home-service-index"
      data-analytics-section="home_service_index"
      className="border-t border-[#2c3b49] bg-[#18222c] py-[clamp(40px,3.33333vw,64px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[352px_minmax(0,1fr)] lg:gap-14 lg:items-start">
          {/* Intro rail */}
          <div>
            <p className="flex items-center gap-3 font-body text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[.02em] text-[#b9c5cf]">
              <span aria-hidden="true" className="inline-block h-[2px] w-6 bg-[#c97a4a]" />
              Electrical services
            </p>
            <h2 className="mt-3 font-heading text-balance text-[clamp(28px,3.4vw,48px)] leading-[1.12] font-[750] tracking-[-.035em] text-[#eaf0f5]">
              Residential In Austin Overview
            </h2>
            <div className="mt-5">
              <Link
                href="/electrical-services"
                data-track-label="service_index_explore"
                className="inline-flex min-h-[44px] items-center font-body text-[clamp(14px,1.1vw,16px)] leading-[1.4] font-bold text-[#c97a4a] underline decoration-[1.5px] underline-offset-[3px] hover:decoration-[3px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c97a4a]"
              >
                Explore Electrical Services
              </Link>
            </div>
          </div>

          {/* Framed service schedule */}
          <div className="rounded-[4px] border border-[#425560] bg-[#18222c] px-4 py-2 md:px-5">
            <ul className="grid grid-cols-1 gap-x-6 md:grid-cols-2">
              {services.map((service, index) => {
                const isFirstRow = index < 2;
                const cell = (
                  <>
                    <span
                      className={`font-body text-[clamp(16px,1.25vw,18px)] leading-[1.35] font-semibold ${
                        service.href
                          ? "text-[#eaf0f5] underline decoration-[1.5px] underline-offset-[3px] group-hover:decoration-[3px]"
                          : "text-[#eaf0f5]"
                      }`}
                    >
                      {service.title}
                    </span>
                  </>
                );
                return (
                  <li
                    key={service.title}
                    className={`min-w-0 py-3 [overflow-wrap:anywhere] ${
                      isFirstRow ? "" : "border-t border-[#2c3b49]"
                    } min-h-[60px] flex flex-col justify-center`}
                  >
                    {service.href ? (
                      <Link
                        href={service.href}
                        data-track-action="service_click"
                        data-track-label={`service_${service.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`}
                        className="group -mx-2 flex min-h-[44px] items-center px-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c97a4a] md:hover:bg-[#202d39]"
                      >
                        {cell}
                      </Link>
                    ) : (
                      <div className="flex min-h-[44px] items-center">{cell}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Photography: from the garage charger to the closed panel */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <figure className="min-w-0">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-[#2c3b49]">
              <GeneratedImage_a53_home__features_1 className="h-full w-full object-cover" />
            </div>
            <figcaption className="mt-3 font-body text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[.02em] text-[#b9c5cf]">
              EV charger installation in an Austin garage
            </figcaption>
          </figure>
          <figure className="min-w-0">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-[#2c3b49]">
              <GeneratedImage_a53_home__features_2 className="h-full w-full object-cover" />
            </div>
            <figcaption className="mt-3 font-body text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[.02em] text-[#b9c5cf]">
              A finished panel, flush and closed
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

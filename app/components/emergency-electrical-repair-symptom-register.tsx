import { GeneratedImage_a53_emergency_repair__hero_1 } from "../../components/generated-assets";

const symptoms = [
  "Breakers that keep tripping",
  "Outlets or switches stop working",
  "Lights that flicker",
];

export default function EmergencyElectricalRepairSymptomRegister() {
  return (
    <section
      id="troubleshooting"
      aria-labelledby="troubleshooting-heading"
      className="border-t border-[#2c3b49] bg-[var(--surface-alt)] py-[clamp(40px,3.33333vw,64px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid min-w-0 grid-cols-1 gap-6 min-[1100px]:grid-cols-[minmax(0,680fr)_minmax(0,456fr)] min-[1100px]:items-center min-[1100px]:gap-12">
          <div className="min-w-0">
            <p className="flex items-center gap-2.5 font-sans text-[clamp(13px,1vw,14px)] font-semibold leading-[1.45] tracking-[.02em] text-[#b9c5cf]">
              <span
                aria-hidden="true"
                className="inline-block h-[2px] w-6 bg-[var(--accent)]"
              />
              Troubleshooting
            </p>
            <h2
              id="troubleshooting-heading"
              className="mt-3 max-w-[19ch] font-heading text-[clamp(28px,3.4vw,48px)] font-[750] leading-[1.12] tracking-[-.035em] text-white text-balance"
            >
              Electrical problems we troubleshoot
            </h2>
            <ul
              role="list"
              className="mt-6 min-w-0 max-w-[600px] list-none border-y border-[#61737D] p-0"
            >
              {symptoms.map((title, i) => (
                <li
                  key={title}
                  className="grid min-h-[56px] grid-cols-[6px_minmax(0,1fr)] items-center gap-4 bg-[var(--surface)] px-4 py-2.5"
                  style={
                    i > 0
                      ? { borderTop: "1px solid #61737D" }
                      : undefined
                  }
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-[1px] bg-[var(--accent)]"
                  />
                  <span className="min-w-0 max-w-[60ch] font-sans text-[clamp(16px,1.25vw,18px)] font-semibold leading-[1.6] text-[#eaf0f5]">
                    {title}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <figure className="m-0 min-w-0">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[4px]">
              <GeneratedImage_a53_emergency_repair__hero_1 className="h-full w-full object-cover" />
            </div>
            <figcaption className="mt-2 max-w-full font-sans text-[clamp(13px,1vw,14px)] font-semibold leading-[1.45] tracking-[.02em] text-[#b9c5cf]">
              Illustrative photo
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

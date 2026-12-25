import Link from "next/link";
import {
  GeneratedImage_a53_about__features_2_1,
  GeneratedImage_a53_about__features_2_2,
} from "../../components/generated-assets";

const photos = [
  {
    Image: GeneratedImage_a53_about__features_2_1,
    alt: "Eye-level residential garage wall with an installed EV charger and its cable loop, partial car at left, soft daylight through",
    caption: "EV charger installation in an Austin garage",
  },
  {
    Image: GeneratedImage_a53_about__features_2_2,
    alt: "Close residential detail of a single flush ivory rocker switch plate on a muted clay plaster wall with subtle side light",
    caption: "A flush switch plate, finished clean",
  },
];

export default function AboutStory() {
  return (
    <section
      id="about-story"
      aria-labelledby="about-story-heading"
      className="bg-[var(--surface)] py-[clamp(40px,3.33333vw,64px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div
          className="grid grid-cols-1 rounded-[4px] border border-[#586872] bg-[var(--surface)] shadow-none md:grid-cols-[minmax(0,392fr)_minmax(0,790fr)]"
        >
          {/* Left cell: eyebrow + heading */}
          <div className="min-w-0 p-5 md:p-8">
            <p className="flex items-center gap-[10px] font-sans text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[.02em] text-[var(--foreground)]">
              <span aria-hidden="true" className="inline-block h-[2px] w-6 bg-[var(--primary)]" />
              What we do
            </p>
            <h2
              id="about-story-heading"
              className="mt-3 max-w-[326px] font-heading text-balance text-[clamp(28px,3.4vw,48px)] leading-[1.12] font-[750] tracking-[-.035em] text-[var(--foreground)]"
            >
              About Brightline Electrical CO. Story
            </h2>
          </div>

          {/* Right cell: key points + services link */}
          <div className="min-w-0 border-t border-[#586872] p-5 md:border-t-0 md:border-s md:border-[#586872] md:p-8">
            <p className="max-w-[60ch] font-sans text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[var(--foreground)]">
              Brightline Electrical Co. handles electrical panel upgrades, EV charger installation, and whole-home surge protection.
            </p>
            <p className="mt-[14px] max-w-[60ch] border-t border-[#586872] pt-[14px] font-sans text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-[var(--foreground)]">
              Our work also includes recessed lighting, ceiling fan mounting, outlet and switch repair, and emergency troubleshooting.
            </p>
            <div className="mt-3">
              <Link
                href="/electrical-services"
                data-track-action="service_click"
                data-track-label="service_electrical-services"
                className="inline-flex min-h-[44px] w-fit items-center font-sans text-[clamp(14px,1vw,15px)] leading-[1.4] font-[650] text-[var(--foreground)] underline decoration-1 underline-offset-4 hover:decoration-2 focus-visible:ring-2 focus-visible:ring-[var(--foreground)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--surface)] focus-visible:outline-none motion-reduce:transition-none"
              >
                Explore electrical services
              </Link>
            </div>
          </div>
        </div>

        {/* Photo pair: garage wall and switch detail, framed 4:3 with captions outside */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {photos.map(({ Image, alt, caption }) => (
            <figure key={caption} className="min-w-0">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-[#586872]">
                <Image className="h-full w-full object-cover" loading="eager" decoding="sync" alt={alt} />
              </div>
              <figcaption className="mt-2 font-sans text-[clamp(13px,1vw,14px)] leading-[1.45] font-semibold tracking-[.02em] text-[var(--foreground)]">
                {caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import AboutHero from "../components/about-hero";
import AboutStory from "../components/about-story";
import AboutFixtureStudies from "../components/about-fixture-studies";
import AboutServiceAreas from "../components/about-service-areas";
import AboutCta from "../components/about-cta";

export const metadata: Metadata = {
  title: "About Brightline Electrical CO. in Austin, TX",
  description:
    "Discover about brightline electrical co. with Brightline Electrical Co.. Featuring verified standards and dedicated client care in Austin. Call today.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutStory />
      <AboutFixtureStudies />
      <AboutServiceAreas />
      <AboutCta />
    </>
  );
}

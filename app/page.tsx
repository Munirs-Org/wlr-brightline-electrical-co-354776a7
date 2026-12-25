import HomeClosingEstimate from "./components/home-closing-estimate";
import HomeEstimatePreparation from "./components/home-estimate-preparation";
import HomeFixturePhotoStudies from "./components/home-fixture-photo-studies";
import HomeHero from "./components/home-hero";
import HomeLocalCoverageIndex from "./components/home-local-coverage-index";
import HomeResidentialServiceIndex from "./components/home-residential-service-index";
import HomeUrgentElectricalFaq from "./components/home-urgent-electrical-faq";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeResidentialServiceIndex />
      <HomeFixturePhotoStudies />
      <HomeEstimatePreparation />
      <HomeLocalCoverageIndex />
      <HomeUrgentElectricalFaq />
      <HomeClosingEstimate />
    </>
  );
}

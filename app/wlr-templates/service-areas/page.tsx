import WlrTemplatesServiceAreasHero from "../../components/wlr-templates-service-areas-hero";
import WlrTemplatesServiceAreasCatalog from "../../components/wlr-templates-service-areas-catalog";
import WlrTemplatesServiceAreasEstimateDetails from "../../components/wlr-templates-service-areas-estimate-details";
import WlrTemplatesServiceAreasCta from "../../components/wlr-templates-service-areas-cta";

export const metadata = {
  robots: { index: false, follow: false },
  title: "Wlr Templates/Service Areas | Brightline Electrical Co.",
  description:
    "Discover wlr templates/service areas with Brightline Electrical Co.. Featuring verified standards and dedicated client care in Austin. Call us now.",
};

export default function WlrTemplatesServiceAreasPage() {
  return (
    <>
      <WlrTemplatesServiceAreasHero />
      <WlrTemplatesServiceAreasCatalog />
      <WlrTemplatesServiceAreasEstimateDetails />
      <WlrTemplatesServiceAreasCta />
    </>
  );
}
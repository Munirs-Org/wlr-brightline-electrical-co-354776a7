import { ListingData } from "@/components/sections/ListingData";
import type { Metadata } from "next";
import ServiceAreasHero from "../components/service-areas-hero";
import ServiceAreasServiceAreaCatalog from "../components/service-areas-service-area-catalog";
import ServiceAreasResidentialFeatureRows from "../components/service-areas-residential-feature-rows";
import ServiceAreasEmergencyCallout from "../components/service-areas-emergency-callout";
import ServiceAreasClosingEstimate from "../components/service-areas-closing-estimate";

export const metadata: Metadata = {
  title: "Residential Service Areas | Brightline Electrical Co.",
  description:
    "Discover residential service areas with Brightline Electrical Co.. Featuring verified standards and dedicated client care in Austin. Call us now.",
};

export default function ServiceAreasPage() {
  return (
    <>
      <ServiceAreasHero />
      <ListingData postTypeSlug="service-areas"><ServiceAreasServiceAreaCatalog /></ListingData>
      <ServiceAreasResidentialFeatureRows />
      <ServiceAreasEmergencyCallout />
      <ServiceAreasClosingEstimate />
    </>
  );
}

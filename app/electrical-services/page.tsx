import { ListingData } from "@/components/sections/ListingData";
import type { Metadata } from "next";
import ElectricalServicesHero from "../components/electrical-services-hero";
import ElectricalServicesServiceCatalog from "../components/electrical-services-service-catalog";
import ElectricalServicesAlternatingFeatureRows from "../components/electrical-services-alternating-feature-rows";
import ElectricalServicesEstimateCta from "../components/electrical-services-estimate-cta";

export const metadata: Metadata = {
  title: "Electrical Services Austin TX | Brightline Electrical",
  description:
    "Discover electrical services austin tx with Brightline Electrical Co.. Featuring verified standards and dedicated client care in Austin. Call us now.",
};

export default function ElectricalServicesPage() {
  return (
    <>
      <ElectricalServicesHero />
      <ListingData postTypeSlug="electrical-services"><ElectricalServicesServiceCatalog /></ListingData>
      <ElectricalServicesAlternatingFeatureRows />
      <ElectricalServicesEstimateCta />
    </>
  );
}

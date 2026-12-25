import type { Metadata } from "next";
import WlrTemplatesLocalServicesHero from "../../components/wlr-templates-local-services-hero";
import WlrTemplatesLocalServicesServiceDirectory from "../../components/wlr-templates-local-services-service-directory";
import WlrTemplatesLocalServicesServiceDetails from "../../components/wlr-templates-local-services-service-details";
import WlrTemplatesLocalServicesCta from "../../components/wlr-templates-local-services-cta";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Wlr Templates/Local Services | Brightline Electrical",
  description:
    "Discover wlr templates/local services with Brightline Electrical Co.. Featuring verified standards and dedicated client care in Austin. Call us now.",
};

export default function Page() {
  return (
    <>
      <WlrTemplatesLocalServicesHero />
      <WlrTemplatesLocalServicesServiceDirectory />
      <WlrTemplatesLocalServicesServiceDetails />
      <WlrTemplatesLocalServicesCta />
    </>
  );
}
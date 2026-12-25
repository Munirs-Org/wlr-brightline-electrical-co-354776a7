import type { Metadata } from "next";
import WlrTemplatesElectricalServicesHero from "../../components/wlr-templates-electrical-services-hero";
import WlrTemplatesElectricalServicesServicePlanning from "../../components/wlr-templates-electrical-services-service-planning";
import WlrTemplatesElectricalServicesServiceFaq from "../../components/wlr-templates-electrical-services-service-faq";
import WlrTemplatesElectricalServicesServiceEstimateCta from "../../components/wlr-templates-electrical-services-service-estimate-cta";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Wlr Templates/Electrical Services | Brightline",
  description:
    "Discover wlr templates/electrical services with Brightline Electrical Co.. Delivering dependable quality and verified care in Austin. Call us now.",
};

export default function Page() {
  return (
    <>
      <WlrTemplatesElectricalServicesHero />
      <WlrTemplatesElectricalServicesServicePlanning />
      <WlrTemplatesElectricalServicesServiceFaq />
      <WlrTemplatesElectricalServicesServiceEstimateCta />
    </>
  );
}
import type { Metadata } from "next";
import ContactHero from "../components/contact-hero";
import ContactMethods from "../components/contact-methods";
import ContactServiceAreaIndex from "../components/contact-service-area-index";
import ContactEstimateCta from "../components/contact-estimate-cta";

export const metadata: Metadata = {
  title: "Contact Brightline Electrical CO. in Austin, TX",
  description:
    "Discover contact brightline electrical co. with Brightline Electrical Co.. Delivering dependable quality and verified care in Austin. Call us now.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactMethods />
      <ContactServiceAreaIndex />
      <ContactEstimateCta />
    </>
  );
}

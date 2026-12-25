import type { Metadata } from "next";
import EmergencyElectricalRepairCta from "../components/emergency-electrical-repair-cta";
import EmergencyElectricalRepairFeatureRow from "../components/emergency-electrical-repair-feature-row";
import EmergencyElectricalRepairHero from "../components/emergency-electrical-repair-hero";
import EmergencyElectricalRepairSymptomRegister from "../components/emergency-electrical-repair-symptom-register";

export const metadata: Metadata = {
  title: "Emergency Electrical Repair Austin TX | Brightline",
  description:
    "Discover emergency electrical repair austin tx with Brightline Electrical Co.. Delivering dependable quality and verified care in Austin. Call us now.",
};

export default function EmergencyElectricalRepairPage() {
  return (
    <>
      <EmergencyElectricalRepairHero />
      <EmergencyElectricalRepairFeatureRow />
      <EmergencyElectricalRepairSymptomRegister />
      <EmergencyElectricalRepairCta />
    </>
  );
}

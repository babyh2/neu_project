import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PartnerHero } from "./PartnerHero";
import { PartnerCapabilities } from "./PartnerCapabilities";
import { PartnershipModels } from "./PartnershipModels";
import { SupplyConnections } from "./SupplyConnections";
import { BuyerInformation } from "./BuyerInformation";

import { InquiryForm } from "./InquiryForm";

export function PartnerPage() {
  return (
    <div className="partner-page">
      <Header activeLinkId="partners" />
      <main>
        <PartnerHero />
        <PartnerCapabilities />
        <PartnershipModels />
        <SupplyConnections />
        <BuyerInformation />
        <InquiryForm />
      </main>
      <Footer />
    </div>
  );
}

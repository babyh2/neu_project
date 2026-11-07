import type { Metadata } from "next";
import { PartnerPage } from "@/components/partner/PartnerPage";
import { partnerContent } from "@/content/partner";

export const metadata: Metadata = {
  title: "Partners | Bao Minh",
  description: partnerContent.hero.description,
};

export default function Page() {
  return <PartnerPage />;
}

import type { Metadata } from "next";
import { RiceOriginsPage } from "@/components/rice-origins/RiceOriginsPage";
import { riceOriginsContent } from "@/content/rice-origins";

export const metadata: Metadata = {
  title: "Rice Origins | Bao Minh",
  description: riceOriginsContent.hero.heading,
};

export default function Page() {
  return <RiceOriginsPage />;
}

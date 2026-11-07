import type { Metadata } from "next";
import { InsightPage } from "@/components/insight/InsightPage";
import { insightContent } from "@/content/insight";

export const metadata: Metadata = {
  title: "Insight | Bao Minh",
  description: insightContent.hero.description,
};

export default function Page() {
  return <InsightPage />;
}

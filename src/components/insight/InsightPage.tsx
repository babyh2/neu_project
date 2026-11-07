import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { InsightHero } from "./InsightHero";
import { FeaturedStory } from "./FeaturedStory";
import { InsightTopics } from "./InsightTopics";
import "./insight.css";

export function InsightPage() {
  return (
    <div className="insight-page">
      <Header activeLinkId="insights" />
      <main>
        <InsightHero />
        <FeaturedStory />
        <InsightTopics />
      </main>
      <Footer />
    </div>
  );
}

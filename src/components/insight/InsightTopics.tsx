import { insightContent } from "@/content/insight";
import { InsightCard } from "./InsightCard";

export function InsightTopics() {
  const { topics } = insightContent;
  return (
    <section className="insight-topics page-container" aria-labelledby="insight-topics-title">
      <p className="insight-eyebrow">{topics.eyebrow}</p>
      <h2 id="insight-topics-title">{topics.heading}</h2>
      <div className="insight-grid">
        {topics.cards.map((card) => (
          <InsightCard key={card.linkId} {...card} />
        ))}
      </div>
    </section>
  );
}

import { Text } from "@/components/i18n/LocaleProvider";
import { insightContent } from "@/content/insight";
import { InsightCard } from "./InsightCard";

export function InsightTopics() {
  const { topics } = insightContent;
  return (
    <section className="insight-topics page-container" aria-labelledby="insight-topics-title">
      <p className="insight-eyebrow">
        <Text>{topics.eyebrow}</Text>
      </p>
      <h2 id="insight-topics-title">
        <Text>{topics.heading}</Text>
      </h2>
      <div className="insight-grid">
        {topics.cards.map((card) => (
          <InsightCard key={card.linkId} {...card} />
        ))}
      </div>
    </section>
  );
}

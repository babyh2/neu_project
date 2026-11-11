import { Text } from "@/components/i18n/LocaleProvider";
import { partnerContent } from "@/content/partner";
import "./partner.css";

export function BuyerInformation() {
  const { buyerSection: section, buyerInfo } = partnerContent;
  return (
    <section className="partner-buyers partner-light-cards" aria-labelledby="partner-buyers-title">
      <div className="page-container partner-business-inner">
        <div className="partner-section-intro">
          <div>
            <p className="partner-eyebrow">
              <Text>{section.eyebrow}</Text>
            </p>
            <h2 id="partner-buyers-title" className="partner-section-heading">
              <Text>{section.heading}</Text>
            </h2>
          </div>
          <p className="partner-intro-text">
            <Text>{section.intro}</Text>
          </p>
        </div>
        <div className="partner-cards">
          {buyerInfo.map((card, index) => (
            <article
              key={card.id}
              className="partner-card"
              aria-labelledby={`buyer-${card.id}-title`}
            >
              <span className="partner-number" aria-hidden="true">
                <Text>{String(index + 1).padStart(2, "0")}</Text>
              </span>
              <h3 id={`buyer-${card.id}-title`}>
                <Text>{card.title}</Text>
              </h3>
              <p>
                <Text>{card.description}</Text>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

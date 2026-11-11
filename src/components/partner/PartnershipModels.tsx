import { Text } from "@/components/i18n/LocaleProvider";
import { partnerContent } from "@/content/partner";
import "./partner.css";

export function PartnershipModels() {
  const { modelsSection: section, models } = partnerContent;
  return (
    <section className="partner-models partner-light-cards" aria-labelledby="partner-models-title">
      <div className="page-container partner-business-inner">
        <div className="partner-section-intro">
          <div>
            <p className="partner-eyebrow">
              <Text>{section.eyebrow}</Text>
            </p>
            <h2 id="partner-models-title" className="partner-section-heading">
              <Text>{section.heading}</Text>
            </h2>
          </div>
          <p className="partner-intro-text">
            <Text>{section.intro}</Text>
          </p>
        </div>
        <div className="partner-cards partner-model-cards">
          {models.map((model, index) => (
            <article
              key={model.id}
              className="partner-card"
              aria-labelledby={`model-${model.id}-title`}
            >
              <span className="partner-number" aria-hidden="true">
                <Text>{String(index + 1).padStart(2, "0")}</Text>
              </span>
              <h3 id={`model-${model.id}-title`}>
                <Text>{model.title}</Text>
              </h3>
              <p>
                <Text>{model.description}</Text>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

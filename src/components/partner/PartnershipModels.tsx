import { partnerContent } from "@/content/partner";
import "./partner.css";

export function PartnershipModels() {
  const { modelsSection: section, models } = partnerContent;
  return (
    <section className="partner-models partner-light-cards" aria-labelledby="partner-models-title">
      <div className="page-container partner-business-inner">
        <div className="partner-section-intro">
          <div>
            <p className="partner-eyebrow">{section.eyebrow}</p>
            <h2 id="partner-models-title" className="partner-section-heading">
              {section.heading}
            </h2>
          </div>
          <p className="partner-intro-text">{section.intro}</p>
        </div>
        <div className="partner-cards partner-model-cards">
          {models.map((model, index) => (
            <article
              key={model.id}
              className="partner-card"
              aria-labelledby={`model-${model.id}-title`}
            >
              <span className="partner-number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 id={`model-${model.id}-title`}>{model.title}</h3>
              <p>{model.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

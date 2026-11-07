import { AssetImage } from "@/components/AssetImage";
import { partnerContent } from "@/content/partner";
import "./partner.css";

export function PartnerCapabilities() {
  const { capabilitiesSection: section, capabilities } = partnerContent;
  return (
    <section className="partner-capabilities" aria-labelledby="partner-capabilities-title">
      <AssetImage assetId="paperTexture" className="partner-paper" />
      <div className="page-container partner-capabilities-inner">
        <div className="partner-section-intro">
          <div>
            <p className="partner-eyebrow">{section.eyebrow}</p>
            <h2 id="partner-capabilities-title" className="partner-section-heading">
              {section.heading}
            </h2>
          </div>
          <p className="partner-intro-text">{section.intro}</p>
        </div>
        <div className="partner-cards">
          {capabilities.map((capability, index) => (
            <article
              key={capability.id}
              className="partner-card"
              aria-labelledby={`capability-${capability.id}-title`}
            >
              <span className="partner-number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 id={`capability-${capability.id}-title`}>{capability.title}</h3>
              <p>{capability.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

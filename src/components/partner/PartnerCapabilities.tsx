import { Text } from "@/components/i18n/LocaleProvider";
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
            <p className="partner-eyebrow">
              <Text>{section.eyebrow}</Text>
            </p>
            <h2 id="partner-capabilities-title" className="partner-section-heading">
              <Text>{section.heading}</Text>
            </h2>
          </div>
          <p className="partner-intro-text">
            <Text>{section.intro}</Text>
          </p>
        </div>
        <div className="partner-cards">
          {capabilities.map((capability, index) => (
            <article
              key={capability.id}
              className="partner-card"
              aria-labelledby={`capability-${capability.id}-title`}
            >
              <span className="partner-number" aria-hidden="true">
                <Text>{String(index + 1).padStart(2, "0")}</Text>
              </span>
              <h3 id={`capability-${capability.id}-title`}>
                <Text>{capability.title}</Text>
              </h3>
              <p>
                <Text>{capability.description}</Text>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

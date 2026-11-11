import { Text } from "@/components/i18n/LocaleProvider";
import { AssetImage } from "@/components/AssetImage";
import { partnerContent } from "@/content/partner";
import "./partner.css";

export function SupplyConnections() {
  const { supply } = partnerContent;
  return (
    <section className="partner-supply" aria-labelledby="partner-supply-title">
      <AssetImage assetId="paperTexture" className="partner-paper" />
      <div className="page-container partner-business-inner partner-supply-layout">
        <div>
          <p className="partner-eyebrow">
            <Text>{supply.eyebrow}</Text>
          </p>
          <h2 id="partner-supply-title" className="partner-section-heading">
            <Text>{supply.heading}</Text>
          </h2>
          <p className="partner-intro-text partner-supply-copy">
            <Text>{supply.intro}</Text>
          </p>
          <p className="partner-intro-text partner-supply-copy" id="partner-supply-disclaimer">
            <Text>{supply.disclaimer}</Text>
          </p>
        </div>
        <ol
          className="partner-supply-steps"
          aria-describedby="partner-supply-disclaimer"
          role="list"
        >
          {supply.steps.map((step, index) => (
            <li key={step}>
              <div className="partner-supply-step">
                <span aria-hidden="true">
                  <Text>{String(index + 1).padStart(2, "0")}</Text> -{" "}
                </span>
                <Text>{step}</Text>
              </div>
              {index < supply.steps.length - 1 && (
                <span className="partner-supply-arrow" aria-hidden="true">
                  ↓
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

import { Text } from "@/components/i18n/LocaleProvider";
import { AssetImage } from "@/components/AssetImage";
import { riceOriginsContent } from "@/content/rice-origins";
import { RegionCard } from "./RegionCard";
import "./regions.css";

export function GrowingRegions() {
  const section = riceOriginsContent.mapSection;
  return (
    <section className="rice-origins-regions" aria-labelledby="origins-regions-title">
      <div className="page-container">
        <div className="rice-origins-regions-intro">
          <div>
            <p className="rice-origins-regions-eyebrow">
              <Text>{section.eyebrow}</Text>
            </p>
            <h2 id="origins-regions-title">
              <Text>{section.heading}</Text>
            </h2>
          </div>
          <p>
            <Text>{section.description}</Text>
          </p>
        </div>
        <div className="rice-origins-regions-layout">
          <AssetImage
            assetId={section.mapImageId}
            className="rice-origins-regions-map"
            label="Map image pending"
          />
          <ul className="rice-origins-regions-list">
            {section.regions.map((region) => (
              <li key={region.id}>
                <RegionCard region={region} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

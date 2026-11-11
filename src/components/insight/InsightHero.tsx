import { Text } from "@/components/i18n/LocaleProvider";
import { AssetImage } from "@/components/AssetImage";
import { insightContent } from "@/content/insight";

export function InsightHero() {
  const { hero } = insightContent;
  return (
    <section className="insight-hero" aria-labelledby="insight-title">
      <div className="page-container insight-hero-content">
        <p className="insight-eyebrow">
          <Text>{hero.eyebrow}</Text>
        </p>
        <h1 id="insight-title">
          <Text>{hero.heading}</Text>
        </h1>
        <p className="insight-hero-description">
          <Text>{hero.description}</Text>
        </p>
      </div>
      <div className="insight-artwork" aria-hidden="true">
        <AssetImage assetId={hero.artworkId} className="insight-artwork-image" eager />
      </div>
    </section>
  );
}

import { AssetImage } from "@/components/AssetImage";
import { insightContent } from "@/content/insight";

export function InsightHero() {
  const { hero } = insightContent;
  return (
    <section className="insight-hero" aria-labelledby="insight-title">
      <div className="page-container insight-hero-content">
        <p className="insight-eyebrow">{hero.eyebrow}</p>
        <h1 id="insight-title">{hero.heading}</h1>
        <p className="insight-hero-description">{hero.description}</p>
      </div>
      <div className="insight-artwork" aria-hidden="true">
        <AssetImage assetId={hero.artworkId} className="insight-artwork-image" eager />
      </div>
    </section>
  );
}

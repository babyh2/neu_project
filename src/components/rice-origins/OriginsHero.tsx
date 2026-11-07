import { AssetImage } from "@/components/AssetImage";
import { riceOriginsContent } from "@/content/rice-origins";
import "./origins.css";

export function OriginsHero() {
  const { hero } = riceOriginsContent;
  return (
    <section className="rice-origins-hero" aria-labelledby="origins-hero-title">
      <div className="page-container rice-origins-hero-inner">
        <p className="rice-origins-hero-eyebrow">{hero.eyebrow}</p>
        <h1 id="origins-hero-title" className="rice-origins-hero-heading">
          {hero.headingLines[0]} <span>{hero.headingLines[1]}</span>
        </h1>
      </div>
      <AssetImage assetId={hero.artworkId} className="rice-origins-hero-artwork" eager />
    </section>
  );
}

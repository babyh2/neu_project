import { Text } from "@/components/i18n/LocaleProvider";
import { AssetImage } from "@/components/AssetImage";
import { riceOriginsContent } from "@/content/rice-origins";
import "./origins.css";

export function OriginsHero() {
  const { hero } = riceOriginsContent;
  return (
    <section className="rice-origins-hero" aria-labelledby="origins-hero-title">
      <div className="page-container rice-origins-hero-inner">
        <p className="rice-origins-hero-eyebrow">
          <Text>{hero.eyebrow}</Text>
        </p>
        <h1 id="origins-hero-title" className="rice-origins-hero-heading">
          <Text>{hero.headingLines[0]}</Text>{" "}
          <span>
            <Text>{hero.headingLines[1]}</Text>
          </span>
        </h1>
      </div>
      <AssetImage assetId={hero.artworkId} className="rice-origins-hero-artwork" eager />
    </section>
  );
}

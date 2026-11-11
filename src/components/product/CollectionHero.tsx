import { Text } from "@/components/i18n/LocaleProvider";
import { AssetImage } from "@/components/AssetImage";
import { productContent } from "@/content/product";

export function CollectionHero() {
  const { hero } = productContent;
  return (
    <section className="product-hero" aria-labelledby="product-hero-title">
      <div className="product-hero-inner page-container">
        <div className="product-hero-copy">
          <p className="product-hero-eyebrow">
            <Text>{hero.eyebrow}</Text>
          </p>
          <h1 id="product-hero-title">
            <Text>{hero.heading}</Text>
          </h1>
          <p className="product-hero-description">
            <Text>{hero.description}</Text>
          </p>
        </div>
      </div>
      <AssetImage assetId={hero.artworkId} className="product-hero-art" eager />
    </section>
  );
}

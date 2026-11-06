import { AssetImage } from "@/components/AssetImage";
import { productContent } from "@/content/product";

export function CollectionHero() {
  const { hero } = productContent;
  return (
    <section className="product-hero" aria-labelledby="product-hero-title">
      <div className="product-hero-inner page-container">
        <div className="product-hero-copy">
          <p className="product-hero-eyebrow">{hero.eyebrow}</p>
          <h1 id="product-hero-title">{hero.heading}</h1>
          <p className="product-hero-description">{hero.description}</p>
        </div>
        <AssetImage assetId={hero.artworkId} className="product-hero-art" eager />
      </div>
    </section>
  );
}

import { AssetImage } from "@/components/AssetImage";
import { homeContent } from "@/content/home";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-inner page-container">
        <div className="hero-copy">
          <h1 id="hero-title">{homeContent.hero.heading}</h1>
          <p>{homeContent.hero.subheading}</p>
        </div>
        <AssetImage assetId={homeContent.hero.imageId} className="hero-art" eager />
      </div>
    </section>
  );
}

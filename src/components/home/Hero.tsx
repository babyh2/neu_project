import { Text } from "@/components/i18n/LocaleProvider";
import { AssetImage } from "@/components/AssetImage";
import { homeContent } from "@/content/home";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-inner page-container">
        <div className="hero-copy">
          <h1 id="hero-title">
            <Text>{homeContent.hero.heading}</Text>
          </h1>
          <p>
            <Text>{homeContent.hero.subheading}</Text>
          </p>
        </div>
      </div>
      <AssetImage assetId={homeContent.hero.imageId} className="hero-art" eager />
    </section>
  );
}

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CollectionHero } from "./CollectionHero";
import { RiceProfile } from "./RiceProfile";
import { CollectionGrid } from "./CollectionGrid";
import { productContent } from "@/content/product";

export function ProductPage() {
  return (
    <div className="product-page">
      <Header activeLinkId="products" />
      <main>
        <CollectionHero />
        {productContent.profiles.map((profile) => (
          <RiceProfile key={profile.id} profile={profile} />
        ))}
        <CollectionGrid />
      </main>
      <Footer />
    </div>
  );
}

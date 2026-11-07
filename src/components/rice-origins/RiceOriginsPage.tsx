import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { OriginsHero } from "./OriginsHero";
import { GrowingRegions } from "./GrowingRegions";
import { PlaceFactors } from "./PlaceFactors";

export function RiceOriginsPage() {
  return (
    <div>
      <Header activeLinkId="riceOrigins" />
      <main>
        <OriginsHero />
        <GrowingRegions />
        <PlaceFactors />
      </main>
      <Footer />
    </div>
  );
}

import { Header } from "@/components/Header";
import { Hero } from "./Hero";
import { Stats } from "./Stats";
import { Story } from "./Story";
import { Products } from "./Products";
import { Origins } from "./Origins";
import { Business } from "./Business";
import { Stories } from "./Stories";
import { Footer } from "@/components/Footer";

export function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stats />
        <Story />
        <Products />
        <Origins />
        <Business />
        <Stories />
      </main>
      <Footer />
    </>
  );
}

import type { Metadata } from "next";
import { ProductPage } from "@/components/product/ProductPage";

export const metadata: Metadata = {
  title: "Product | Bao Minh",
  description: "Discover the character of Vietnamese rice.",
};

export default function Page() {
  return <ProductPage />;
}

import { productContent } from "@/content/product";
import { CollectionCard } from "./CollectionCard";

export function CollectionGrid() {
  return (
    <section className="product-collections" aria-labelledby="product-collections-title">
      <div className="page-container">
        <h2 className="product-collections-title" id="product-collections-title">
          <span>{productContent.collectionHeading}</span>
        </h2>
        <div className="product-collections-grid">
          {productContent.collections.map((collection) => (
            <CollectionCard key={collection.id} collection={collection} />
          ))}
        </div>
      </div>
    </section>
  );
}

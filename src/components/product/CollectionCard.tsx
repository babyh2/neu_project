import { AssetImage } from "@/components/AssetImage";
import { ConfiguredLink } from "@/components/ConfiguredLink";
import type { CollectionData } from "@/content/product";

export function CollectionCard({ collection }: { collection: CollectionData }) {
  return (
    <article className="product-collection-card">
      <AssetImage
        assetId={collection.imageId}
        className="product-collection-image"
        label="Collection image pending"
      />
      <div className="product-collection-copy">
        <h3>{collection.title}</h3>
        <ConfiguredLink linkId={collection.orderLinkId} className="product-collection-order">
          ORDER NOW
        </ConfiguredLink>
      </div>
    </article>
  );
}

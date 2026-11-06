import { AssetImage } from "@/components/AssetImage";
import { ConfiguredLink } from "@/components/ConfiguredLink";
import { homeContent } from "@/content/home";

export function Products() {
  return (
    <section className="products-section" aria-labelledby="products-heading">
      <div className="page-container">
        <p className="section-eyebrow">- HERO PRODUCT</p>
        <h2 id="products-heading" className="section-heading">
          Grains with <span>a story to tell.</span>
        </h2>
        <div className="product-grid">
          {homeContent.products.map((product) => (
            <ConfiguredLink key={product.imageId} linkId={product.linkId} className="product-card">
              <AssetImage assetId={product.imageId} className="product-image" />
              <span className="product-card-copy">
                <span className="product-label">{product.label}</span>
                <strong>{product.title}</strong>
                <span className="product-description">{product.description}</span>
              </span>
            </ConfiguredLink>
          ))}
        </div>
        <ConfiguredLink linkId="products" className="section-view-link">
          VIEW ALL PRODUCTS
        </ConfiguredLink>
      </div>
    </section>
  );
}

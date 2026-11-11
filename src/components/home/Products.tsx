import { Text } from "@/components/i18n/LocaleProvider";
import { AssetImage } from "@/components/AssetImage";
import { ConfiguredLink } from "@/components/ConfiguredLink";
import { homeContent } from "@/content/home";

export function Products() {
  return (
    <section className="products-section" aria-labelledby="products-heading">
      <div className="page-container">
        <p className="section-eyebrow">
          <Text>{"- HERO PRODUCT"}</Text>
        </p>
        <h2 id="products-heading" className="section-heading">
          <Text>{"Grains with"}</Text>{" "}
          <span>
            <Text>{"a story to tell."}</Text>
          </span>
        </h2>
        <div className="product-grid">
          {homeContent.products.map((product) => (
            <ConfiguredLink key={product.imageId} linkId={product.linkId} className="product-card">
              <AssetImage assetId={product.imageId} className="product-image" />
              <span className="product-card-copy">
                <span className="product-label">
                  <Text>{product.label}</Text>
                </span>
                <strong>
                  <Text>{product.title}</Text>
                </strong>
                <span className="product-description">
                  <Text>{product.description}</Text>
                </span>
              </span>
            </ConfiguredLink>
          ))}
        </div>
        <ConfiguredLink linkId="products" className="section-view-link">
          <Text>{"VIEW ALL PRODUCTS"}</Text>
        </ConfiguredLink>
      </div>
    </section>
  );
}

import { AssetImage } from "@/components/AssetImage";
import { ConfiguredLink } from "@/components/ConfiguredLink";
import { insightContent } from "@/content/insight";

export function FeaturedStory() {
  const { featured } = insightContent;
  return (
    <section className="insight-featured page-container" aria-labelledby="insight-featured-title">
      <div className="insight-featured-media">
        <AssetImage assetId={featured.imageId} className="insight-featured-image" />
      </div>
      <div className="insight-featured-copy">
        <h2 id="insight-featured-title">{featured.title}</h2>
        <p>{featured.description}</p>
        <ConfiguredLink linkId={featured.linkId} className="insight-explore">
          EXPLORE
        </ConfiguredLink>
      </div>
    </section>
  );
}

import { Text } from "@/components/i18n/LocaleProvider";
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
        <h2 id="insight-featured-title">
          <Text>{featured.title}</Text>
        </h2>
        <p>
          <Text>{featured.description}</Text>
        </p>
        <ConfiguredLink linkId={featured.linkId} className="insight-explore">
          <Text>{"EXPLORE"}</Text>
        </ConfiguredLink>
      </div>
    </section>
  );
}

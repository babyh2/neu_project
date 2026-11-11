import { Text } from "@/components/i18n/LocaleProvider";
import { AssetImage } from "@/components/AssetImage";
import type { GrowingRegionData } from "@/content/rice-origins";

export function RegionCard({ region }: { region: GrowingRegionData }) {
  return (
    <article className="rice-origins-region" aria-labelledby={`region-${region.id}-title`}>
      <AssetImage assetId={region.imageId} className="rice-origins-region-image" />
      <div className="rice-origins-region-copy">
        <p className="rice-origins-region-category">
          <Text>{region.category}</Text>
        </p>
        <h3 id={`region-${region.id}-title`}>
          <Text>{region.title}</Text>
        </h3>
        <p className="rice-origins-region-rice">
          <strong>
            <Text>{"Featured rice:"}</Text>
          </strong>{" "}
          <Text>{region.featuredRice}</Text>
        </p>
        <p>
          <Text>{region.description}</Text>
        </p>
      </div>
    </article>
  );
}

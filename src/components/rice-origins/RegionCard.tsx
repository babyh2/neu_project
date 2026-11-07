import { AssetImage } from "@/components/AssetImage";
import type { GrowingRegionData } from "@/content/rice-origins";

export function RegionCard({ region }: { region: GrowingRegionData }) {
  return (
    <article className="rice-origins-region" aria-labelledby={`region-${region.id}-title`}>
      <AssetImage assetId={region.imageId} className="rice-origins-region-image" />
      <div className="rice-origins-region-copy">
        <p className="rice-origins-region-category">{region.category}</p>
        <h3 id={`region-${region.id}-title`}>{region.title}</h3>
        <p className="rice-origins-region-rice">
          <strong>Featured rice:</strong> {region.featuredRice}
        </p>
        <p>{region.description}</p>
      </div>
    </article>
  );
}

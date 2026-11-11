import { Text } from "@/components/i18n/LocaleProvider";
import { AssetImage } from "@/components/AssetImage";
import { ConfiguredLink } from "@/components/ConfiguredLink";
import type { ImageId, LinkId } from "@/content/registry-types";

export function InsightCard({
  title,
  description,
  imageId,
  linkId,
}: {
  title: string;
  description: string;
  imageId: ImageId;
  linkId: LinkId;
}) {
  return (
    <article className="insight-card">
      <AssetImage assetId={imageId} className="insight-card-image" />
      <div className="insight-card-copy">
        <h3>
          <Text>{title}</Text>
        </h3>
        <p>
          <Text>{description}</Text>
        </p>
        <ConfiguredLink
          linkId={linkId}
          className="insight-explore card-cover-link"
          ariaLabel={title}
        >
          <Text>{"EXPLORE"}</Text>
        </ConfiguredLink>
      </div>
    </article>
  );
}

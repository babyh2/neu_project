import { LocalizedElement, Text } from "@/components/i18n/LocaleProvider";
import { AssetImage } from "@/components/AssetImage";
import { ConfiguredLink } from "@/components/ConfiguredLink";
import { homeContent } from "@/content/home";

export function Origins() {
  return (
    <section className="origins-section" aria-labelledby="origins-heading">
      <div className="page-container origins-inner">
        <div>
          <p className="section-eyebrow">
            <Text>{"- RICE ORIGINS"}</Text>
          </p>
          <h2 id="origins-heading" className="section-heading">
            <Text>{"Every grain"}</Text>{" "}
            <span>
              <Text>{"has a place."}</Text>
            </span>
          </h2>
          <p className="origins-description">
            <Text>{homeContent.origins.description}</Text>
          </p>
          <LocalizedElement as="div" className="place-list" aria-label="Growing regions">
            {homeContent.origins.places.map((place) => (
              <ConfiguredLink key={place.linkId} linkId={place.linkId} className="place-chip">
                <Text>{place.label}</Text>
              </ConfiguredLink>
            ))}
          </LocalizedElement>
        </div>
        <ConfiguredLink linkId={homeContent.origins.imageLinkId} className="origins-image-link">
          <AssetImage assetId={homeContent.origins.imageId} className="origins-image" />
        </ConfiguredLink>
      </div>
    </section>
  );
}

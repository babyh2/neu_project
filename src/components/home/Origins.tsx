import { AssetImage } from "@/components/AssetImage";
import { ConfiguredLink } from "@/components/ConfiguredLink";
import { homeContent } from "@/content/home";

export function Origins() {
  return (
    <section className="origins-section" aria-labelledby="origins-heading">
      <div className="page-container origins-inner">
        <div>
          <p className="section-eyebrow">- RICE ORIGINS</p>
          <h2 id="origins-heading" className="section-heading">
            Every grain <span>has a place.</span>
          </h2>
          <p className="origins-description">{homeContent.origins.description}</p>
          <div className="place-list" aria-label="Growing regions">
            {homeContent.origins.places.map((place) => (
              <ConfiguredLink key={place.linkId} linkId={place.linkId} className="place-chip">
                {place.label}
              </ConfiguredLink>
            ))}
          </div>
        </div>
        <ConfiguredLink linkId={homeContent.origins.imageLinkId} className="origins-image-link">
          <AssetImage assetId={homeContent.origins.imageId} className="origins-image" />
        </ConfiguredLink>
      </div>
    </section>
  );
}

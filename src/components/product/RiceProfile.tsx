import { AssetImage } from "@/components/AssetImage";
import type { RiceProfileData } from "@/content/product";

export function RiceProfile({ profile }: { profile: RiceProfileData }) {
  return (
    <section
      className={`product-profile product-profile-${profile.imageSide}`}
      aria-labelledby={`product-profile-${profile.id}`}
    >
      <div className="product-profile-inner page-container">
        <h2 className="product-profile-title" id={`product-profile-${profile.id}`}>
          <span>{profile.titlePrimary}</span>
          <span>{profile.titleSecondary}</span>
        </h2>
        <AssetImage
          assetId={profile.imageId}
          className="product-profile-image"
          label="Rice image pending"
        />
        <dl className="product-profile-attributes">
          {profile.attributes.map(({ label, value }) => (
            <div className="product-profile-row" key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

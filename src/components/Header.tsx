import { AssetImage } from "./AssetImage";
import { ConfiguredLink } from "./ConfiguredLink";
import { MobileNavigation } from "./MobileNavigation";
import { homeContent } from "@/content/home";

export function Header() {
  return (
    <header className="site-header">
      <div className="site-header-inner page-container">
        <ConfiguredLink linkId="home" className="brand">
          <AssetImage
            assetId="brandLogo"
            className="brand-image"
            eager
            label="Bao Minh logo pending"
          />
          <span className="brand-wordmark">BAO MINH</span>
        </ConfiguredLink>
        <nav className="desktop-navigation" aria-label="Main navigation">
          {homeContent.navigation.map((item) => (
            <ConfiguredLink key={item.linkId} linkId={item.linkId}>
              {item.label}
            </ConfiguredLink>
          ))}
        </nav>
        <div className="desktop-actions">
          <div className="language-links" aria-label="Languages">
            {homeContent.languages.map((item) => (
              <ConfiguredLink key={item.linkId} linkId={item.linkId}>
                {item.label}
              </ConfiguredLink>
            ))}
          </div>
          <ConfiguredLink linkId="order" className="order-link">
            ORDER
          </ConfiguredLink>
        </div>
        <MobileNavigation />
      </div>
    </header>
  );
}

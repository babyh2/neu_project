import { AssetImage } from "./AssetImage";
import { ConfiguredLink } from "./ConfiguredLink";
import { MobileNavigation } from "./MobileNavigation";
import { siteContent } from "@/content/site";
import type { LinkId } from "@/content/registry-types";
import { assets } from "@/content/assets";

export function Header({ activeLinkId = "home" }: { activeLinkId?: LinkId }) {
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
          {!assets.brandLogo.src && <span className="brand-wordmark">BAO MINH</span>}
        </ConfiguredLink>
        <nav className="desktop-navigation" aria-label="Main navigation">
          {siteContent.navigation.map((item) => (
            <ConfiguredLink
              key={item.linkId}
              linkId={item.linkId}
              ariaCurrent={activeLinkId === item.linkId ? "page" : undefined}
              className={activeLinkId === item.linkId ? "nav-current" : ""}
            >
              {item.label}
            </ConfiguredLink>
          ))}
        </nav>
        <div className="desktop-actions">
          <div className="language-links" aria-label="Languages">
            {siteContent.languages.map((item) => (
              <ConfiguredLink key={item.linkId} linkId={item.linkId}>
                {item.label}
              </ConfiguredLink>
            ))}
          </div>
          <ConfiguredLink linkId="order" className="order-link">
            ORDER
          </ConfiguredLink>
        </div>
        <MobileNavigation activeLinkId={activeLinkId} />
      </div>
    </header>
  );
}

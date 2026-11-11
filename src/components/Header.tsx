import { AssetImage } from "./AssetImage";
import { ConfiguredLink } from "./ConfiguredLink";
import { MobileNavigation } from "./MobileNavigation";
import { siteContent } from "@/content/site";
import type { LinkId } from "@/content/registry-types";
import { assets } from "@/content/assets";
import { LanguageSelector } from "./i18n/LanguageSelector";
import { LocalizedElement, Text } from "./i18n/LocaleProvider";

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
        <LocalizedElement as="nav" className="desktop-navigation" aria-label="Main navigation">
          {siteContent.navigation.map((item) => (
            <ConfiguredLink
              key={item.linkId}
              linkId={item.linkId}
              ariaCurrent={activeLinkId === item.linkId ? "page" : undefined}
              className={activeLinkId === item.linkId ? "nav-current" : ""}
            >
              <Text>{item.label}</Text>
            </ConfiguredLink>
          ))}
        </LocalizedElement>
        <div className="desktop-actions">
          <LanguageSelector />
          <ConfiguredLink linkId="order" className="order-link">
            <Text>ORDER</Text>
          </ConfiguredLink>
        </div>
        <MobileNavigation activeLinkId={activeLinkId} />
      </div>
    </header>
  );
}

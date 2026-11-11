import { AssetImage } from "@/components/AssetImage";
import { ConfiguredLink } from "@/components/ConfiguredLink";
import { siteContent } from "@/content/site";
import { assets } from "@/content/assets";
import { Text } from "./i18n/LocaleProvider";

export function Footer() {
  const footer = siteContent.footer;
  return (
    <footer className="site-footer">
      <div className="page-container footer-grid">
        <div className="footer-contact">
          <ConfiguredLink linkId="home" className="footer-brand">
            <AssetImage assetId="brandLogo" className="footer-logo" />
            {!assets.brandLogo.src && <span>BAO MINH</span>}
          </ConfiguredLink>
          <p>
            <strong>
              <Text>Address:</Text>
            </strong>{" "}
            <Text>{footer.address}</Text>
          </p>
          {footer.contacts.map((contact) => (
            <p key={contact.linkId}>
              <strong>
                <Text>{contact.label}</Text>
              </strong>{" "}
              <ConfiguredLink linkId={contact.linkId}>
                <Text>{contact.value}</Text>
              </ConfiguredLink>
            </p>
          ))}
          <div className="footer-social">
            {footer.social.map((social) => (
              <ConfiguredLink key={social.linkId} linkId={social.linkId} className="social-link">
                <AssetImage assetId={social.imageId} className="social-icon" />
              </ConfiguredLink>
            ))}
          </div>
        </div>
        {[0, 1].map((column) => (
          <div className="footer-policy" key={column}>
            <h2>
              <Text>{column === 0 ? "POLICIES" : "Customer Guide"}</Text>
            </h2>
            {footer.policies.map((policy, index) => (
              <ConfiguredLink key={policy} linkId={policy}>
                <Text>
                  {
                    (column === 0
                      ? [
                          "Privacy Policy",
                          "Shipping Policy",
                          "Return & Exchage Policy",
                          "Terms of Use",
                        ]
                      : ["Shopping Guide", "Paymet Guide", "Paymet Guide", "Terms of Service"])[
                      index
                    ]
                  }
                </Text>
              </ConfiguredLink>
            ))}
          </div>
        ))}
        <div className="footer-certification">
          <h2>
            <Text>CERTIFICATION</Text>
          </h2>
          <div>
            {footer.certifications.map((certificate) => (
              <AssetImage
                key={certificate}
                assetId={certificate}
                className="certification-image"
                label="Certification pending"
              />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

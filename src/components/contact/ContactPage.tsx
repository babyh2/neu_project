import { LocalizedElement, Text } from "@/components/i18n/LocaleProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CompanyContact } from "./CompanyContact";
import { ContactFields } from "./ContactFields";
import "./contact.css";
import { links } from "@/content/links";
export function ContactPage() {
  return (
    <div className="contact-page">
      <Header activeLinkId="contact" />
      <main className="contact-main">
        <div className="contact-left">
          <CompanyContact />
          <ContactFields />
        </div>
        <div className="contact-map-container">
          {links.contactMap.href ? (
            <LocalizedElement
              as="iframe"
              className="contact-map"
              src={links.contactMap.href}
              title="Google Maps — Bao Minh Company, 123 Dinh Cong Ha, Hanoi"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          ) : (
            <p>
              <Text>Map unavailable.</Text>
            </p>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

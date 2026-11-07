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
        <CompanyContact />
        <div className="contact-panels">
          <ContactFields />
          <iframe
            className="contact-map"
            src={links.contactMap.href}
            title="Google Maps — Bao Minh Company, 123 Dinh Cong Ha, Hanoi"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </main>
      <Footer />
    </div>
  );
}

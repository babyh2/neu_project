import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CompanyContact } from "./CompanyContact";
import { ContactFields } from "./ContactFields";
import "./contact.css";
export function ContactPage() {
  return (
    <div className="contact-page">
      <Header activeLinkId="contact" />
      <main className="contact-main">
        <CompanyContact />
        <ContactFields />
      </main>
      <Footer />
    </div>
  );
}

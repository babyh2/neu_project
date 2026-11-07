import { ConfiguredLink } from "@/components/ConfiguredLink";
import { contactContent as content } from "@/content/contact";
export function CompanyContact() {
  return (
    <section className="contact-company" aria-labelledby="contact-title">
      <h1 id="contact-title">{content.companyHeading}</h1>
      <p>
        <strong>Address:</strong> {content.address}
      </p>
      {[content.hotline, content.email].map((item) => (
        <p key={item.linkId}>
          <strong>{item.label}</strong>{" "}
          <ConfiguredLink linkId={item.linkId}>{item.value}</ConfiguredLink>
        </p>
      ))}
    </section>
  );
}

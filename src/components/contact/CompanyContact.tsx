import { Text } from "@/components/i18n/LocaleProvider";
import { ConfiguredLink } from "@/components/ConfiguredLink";
import { contactContent as content } from "@/content/contact";
export function CompanyContact() {
  return (
    <section className="contact-company" aria-labelledby="contact-title">
      <h1 id="contact-title">
        <Text>{content.companyHeading}</Text>
      </h1>
      <p>
        <strong>
          <Text>{"Address:"}</Text>
        </strong>{" "}
        <Text>{content.address}</Text>
      </p>
      {[content.hotline, content.email].map((item) => (
        <p key={item.linkId}>
          <strong>
            <Text>{item.label}</Text>
          </strong>{" "}
          <ConfiguredLink linkId={item.linkId}>
            <Text>{item.value}</Text>
          </ConfiguredLink>
        </p>
      ))}
      <ConfiguredLink linkId={content.storeLinkId} className="contact-button contact-store">
        <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
          <path d="M2 11 12 2l10 9-2 2-1-1v10H5V12l-1 1z" />
        </svg>
        <Text>{content.storeLabel}</Text>
      </ConfiguredLink>
    </section>
  );
}

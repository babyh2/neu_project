import { LocalizedElement, Text } from "@/components/i18n/LocaleProvider";
import { ConfiguredLink } from "@/components/ConfiguredLink";
import { partnerContent } from "@/content/partner";
import "./partner.css";

export function PartnerHero() {
  const { hero } = partnerContent;
  return (
    <section className="partner-hero" aria-labelledby="partner-hero-title">
      <div className="page-container partner-hero-inner">
        <p className="partner-eyebrow">
          <Text>{hero.eyebrow}</Text>
        </p>
        <LocalizedElement
          as="h1"
          id="partner-hero-title"
          className="partner-hero-heading"
          aria-label={hero.heading}
        >
          {hero.headingLines.map((line, index) => (
            <span key={line}>
              <Text>{index > 0 ? " " : ""}</Text>
              <Text>{line}</Text>
            </span>
          ))}
        </LocalizedElement>
        <p className="partner-hero-description">
          <Text>{hero.description}</Text>
        </p>
        <ConfiguredLink linkId={hero.quoteLinkId} className="partner-quote-link">
          <Text>{hero.quoteLabel}</Text>
        </ConfiguredLink>
      </div>
    </section>
  );
}

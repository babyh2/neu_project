import { ConfiguredLink } from "@/components/ConfiguredLink";
import { partnerContent } from "@/content/partner";
import "./partner.css";

export function PartnerHero() {
  const { hero } = partnerContent;
  return (
    <section className="partner-hero" aria-labelledby="partner-hero-title">
      <div className="page-container partner-hero-inner">
        <p className="partner-eyebrow">{hero.eyebrow}</p>
        <h1 id="partner-hero-title" className="partner-hero-heading" aria-label={hero.heading}>
          {hero.headingLines.map((line, index) => (
            <span key={line}>
              {index > 0 ? " " : ""}
              {line}
            </span>
          ))}
        </h1>
        <p className="partner-hero-description">{hero.description}</p>
        <ConfiguredLink linkId={hero.quoteLinkId} className="partner-quote-link">
          {hero.quoteLabel}
        </ConfiguredLink>
      </div>
    </section>
  );
}

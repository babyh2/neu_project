import { ConfiguredLink } from "@/components/ConfiguredLink";
import { homeContent } from "@/content/home";

export function Business() {
  return (
    <section className="business-section" aria-labelledby="business-heading">
      <div className="page-container business-inner">
        <div>
          <p className="section-eyebrow">- FOR BUSINESS PARTNERS</p>
          <h2 id="business-heading" className="section-heading">
            Bring Vietnamese rice <span>to your market.</span>
          </h2>
          <p>{homeContent.business.description}</p>
        </div>
        <ConfiguredLink linkId={homeContent.business.linkId} className="business-link">
          CONTACT NOW!
        </ConfiguredLink>
      </div>
    </section>
  );
}

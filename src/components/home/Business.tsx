import { Text } from "@/components/i18n/LocaleProvider";
import { ConfiguredLink } from "@/components/ConfiguredLink";
import { homeContent } from "@/content/home";

export function Business() {
  return (
    <section className="business-section" aria-labelledby="business-heading">
      <div className="page-container business-inner">
        <div>
          <p className="section-eyebrow">
            <Text>{"- FOR BUSINESS PARTNERS"}</Text>
          </p>
          <h2 id="business-heading" className="section-heading">
            <Text>{"Bring Vietnamese rice"}</Text>{" "}
            <span>
              <Text>{"to your market."}</Text>
            </span>
          </h2>
          <p>
            <Text>{homeContent.business.description}</Text>
          </p>
        </div>
        <ConfiguredLink linkId={homeContent.business.linkId} className="business-link">
          <Text>{"CONTACT NOW!"}</Text>
        </ConfiguredLink>
      </div>
    </section>
  );
}

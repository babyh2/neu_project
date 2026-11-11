import { Text } from "@/components/i18n/LocaleProvider";
import { AssetImage } from "@/components/AssetImage";
import { ConfiguredLink } from "@/components/ConfiguredLink";
import { homeContent } from "@/content/home";

export function Stories() {
  return (
    <section className="stories-section" aria-labelledby="stories-heading">
      <div className="page-container">
        <p className="section-eyebrow">
          <Text>{"- FIELD NOTES & STORIES"}</Text>
        </p>
        <div className="stories-heading-row">
          <h2 id="stories-heading" className="section-heading">
            <Text>{"Stories worth sharing"}</Text>
          </h2>
          <ConfiguredLink linkId="insightTopics" className="section-view-link">
            <Text>{"READ INSIGHT"}</Text>
          </ConfiguredLink>
        </div>
        <div className="stories-grid">
          {homeContent.articles.map((article) => (
            <ConfiguredLink key={article.imageId} linkId={article.linkId} className="story-card">
              <AssetImage assetId={article.imageId} className="story-card-image" />
              <span className="story-card-copy">
                <span className="story-card-label">
                  <Text>{"OUR STORY"}</Text>
                </span>
                <strong>
                  <Text>{article.title}</Text>
                </strong>
                <span className="story-card-description">
                  <Text>{article.description}</Text>
                </span>
                <span className="story-card-read">
                  <Text>{"READ STORY"}</Text>
                </span>
              </span>
            </ConfiguredLink>
          ))}
        </div>
      </div>
    </section>
  );
}

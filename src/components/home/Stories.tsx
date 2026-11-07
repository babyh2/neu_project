import { AssetImage } from "@/components/AssetImage";
import { ConfiguredLink } from "@/components/ConfiguredLink";
import { homeContent } from "@/content/home";

export function Stories() {
  return (
    <section className="stories-section" aria-labelledby="stories-heading">
      <div className="page-container">
        <p className="section-eyebrow">- FIELD NOTES &amp; STORIES</p>
        <div className="stories-heading-row">
          <h2 id="stories-heading" className="section-heading">
            Stories worth sharing
          </h2>
          <ConfiguredLink linkId="insightTopics" className="section-view-link">
            READ INSIGHT
          </ConfiguredLink>
        </div>
        <div className="stories-grid">
          {homeContent.articles.map((article) => (
            <ConfiguredLink key={article.imageId} linkId={article.linkId} className="story-card">
              <AssetImage assetId={article.imageId} className="story-card-image" />
              <span className="story-card-copy">
                <span className="story-card-label">OUR STORY</span>
                <strong>{article.title}</strong>
                <span className="story-card-description">{article.description}</span>
                <span className="story-card-read">READ STORY</span>
              </span>
            </ConfiguredLink>
          ))}
        </div>
      </div>
    </section>
  );
}

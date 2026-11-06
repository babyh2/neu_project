import { AssetImage } from "@/components/AssetImage";
import { homeContent } from "@/content/home";

export function Story() {
  const story = homeContent.story;
  return (
    <section className="story" aria-labelledby="story-title">
      <div className="story-inner page-container">
        <AssetImage
          assetId={story.imageId}
          className="story-image"
          label="Growing region image pending"
        />
        <div className="story-copy">
          <p className="story-eyebrow">{story.eyebrow}</p>
          <h2 id="story-title">
            {story.heading}
            <span>{story.subheading}</span>
          </h2>
          {story.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <blockquote>{story.quote}</blockquote>
        </div>
      </div>
    </section>
  );
}

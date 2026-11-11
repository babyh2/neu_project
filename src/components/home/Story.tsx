import { Text } from "@/components/i18n/LocaleProvider";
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
          <p className="story-eyebrow">
            <Text>{story.eyebrow}</Text>
          </p>
          <h2 id="story-title">
            <Text>{story.heading}</Text>
            <span>
              <Text>{story.subheading}</Text>
            </span>
          </h2>
          {story.paragraphs.map((paragraph) => (
            <p key={paragraph}>
              <Text>{paragraph}</Text>
            </p>
          ))}
          <blockquote>
            <Text>{story.quote}</Text>
          </blockquote>
        </div>
      </div>
    </section>
  );
}

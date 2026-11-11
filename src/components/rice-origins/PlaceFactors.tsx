import { Text } from "@/components/i18n/LocaleProvider";
import { riceOriginsContent } from "@/content/rice-origins";
import "./place-factors.css";

export function PlaceFactors() {
  const section = riceOriginsContent.placeSection;
  return (
    <section className="rice-origins-place" aria-labelledby="origins-place-title">
      <div className="page-container">
        <div className="rice-origins-place-intro">
          <div>
            <p className="rice-origins-place-eyebrow">
              <Text>{section.eyebrow}</Text>
            </p>
            <h2 id="origins-place-title">
              <Text>{section.heading}</Text>
            </h2>
          </div>
          <p>
            <Text>{section.description}</Text>
          </p>
        </div>
        <ul className="rice-origins-place-list">
          {section.factors.map((factor) => (
            <li key={factor.id}>
              <article aria-labelledby={`factor-${factor.id}-title`}>
                <h3 id={`factor-${factor.id}-title`}>
                  <Text>{factor.title}</Text>
                </h3>
                <p>
                  <Text>{factor.description}</Text>
                </p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import { riceOriginsContent } from "@/content/rice-origins";
import "./place-factors.css";

export function PlaceFactors() {
  const section = riceOriginsContent.placeSection;
  return (
    <section className="rice-origins-place" aria-labelledby="origins-place-title">
      <div className="page-container">
        <div className="rice-origins-place-intro">
          <div>
            <p className="rice-origins-place-eyebrow">{section.eyebrow}</p>
            <h2 id="origins-place-title">{section.heading}</h2>
          </div>
          <p>{section.description}</p>
        </div>
        <ul className="rice-origins-place-list">
          {section.factors.map((factor) => (
            <li key={factor.id}>
              <article aria-labelledby={`factor-${factor.id}-title`}>
                <h3 id={`factor-${factor.id}-title`}>{factor.title}</h3>
                <p>{factor.description}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

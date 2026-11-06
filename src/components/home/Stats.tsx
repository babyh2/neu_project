import { homeContent } from "@/content/home";

export function Stats() {
  return (
    <section className="stats" aria-label="Bao Minh at a glance">
      <div className="page-container">
        <ul className="stats-list">
          {homeContent.stats.map((item) => (
            <li key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

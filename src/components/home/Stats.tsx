import { LocalizedElement, Text } from "@/components/i18n/LocaleProvider";
import { homeContent } from "@/content/home";

export function Stats() {
  return (
    <LocalizedElement as="section" className="stats" aria-label="Bao Minh at a glance">
      <div className="page-container">
        <ul className="stats-list">
          {homeContent.stats.map((item) => (
            <li key={item.label}>
              <strong>
                <Text>{item.value}</Text>
              </strong>
              <span>
                <Text>{item.label}</Text>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </LocalizedElement>
  );
}

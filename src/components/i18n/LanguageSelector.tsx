"use client";

import { locales, isLocale } from "@/content/translations";
import { chooseLocale, useLocale } from "./LocaleProvider";

export function LanguageSelector() {
  const { locale, t } = useLocale();
  return (
    <label className="language-selector">
      <span className="sr-only">{t("Language")}</span>
      <select
        aria-label={t("Language")}
        value={locale}
        onChange={(event) => {
          if (isLocale(event.target.value)) chooseLocale(event.target.value);
        }}
      >
        {locales.map(({ code, label }) => (
          <option key={code} value={code} lang={code}>
            {label}
          </option>
        ))}
      </select>
    </label>
  );
}

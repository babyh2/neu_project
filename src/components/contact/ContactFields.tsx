"use client";

import { useState, useSyncExternalStore } from "react";
import { useLocale, Text } from "@/components/i18n/LocaleProvider";
import { contactContent as content } from "@/content/contact";

const subscribe = () => () => {};
export function ContactFields() {
  const { t } = useLocale();
  const [submitted, setSubmitted] = useState(false);
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  return (
    <section className="contact-fields" aria-labelledby="contact-fields-title">
      <h2 id="contact-fields-title">
        <Text>{content.messageSectionHeading}</Text>
      </h2>
      <form
        aria-labelledby="contact-fields-title"
        aria-describedby="contact-demo-notice"
        autoComplete="off"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(true);
        }}
        onChange={() => setSubmitted(false)}
      >
        <div className="contact-fields-grid">
          {content.fields.map((field) => (
            <div className={`contact-field contact-field-${field.id}`} key={field.id}>
              <label className="sr-only" htmlFor={`contact-${field.id}`}>
                <Text>{field.label}</Text>
              </label>
              {field.type === "textarea" ? (
                <textarea
                  id={`contact-${field.id}`}
                  name={field.id}
                  rows={6}
                  placeholder={t(field.label)}
                />
              ) : (
                <input
                  id={`contact-${field.id}`}
                  name={field.id}
                  type={field.type}
                  placeholder={t(field.label)}
                />
              )}
            </div>
          ))}
        </div>
        <button className="contact-button contact-send" type="submit" disabled={!ready}>
          <Text>{content.sendLabel}</Text>
        </button>
        <p className="contact-notice" id="contact-demo-notice">
          <Text>{content.demoNotice}</Text>
        </p>
        <div className="contact-result" role="status">
          {submitted && (
            <p>
              <Text>{content.demoResult}</Text>
            </p>
          )}
        </div>
      </form>
    </section>
  );
}

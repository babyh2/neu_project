"use client";
import { useLocale, Text } from "@/components/i18n/LocaleProvider";

import { useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { AssetImage } from "@/components/AssetImage";
import { partnerContent } from "@/content/partner";
import {
  validateInquiry,
  type InquiryErrors,
  type InquiryField,
  type InquiryValues,
} from "@/content/inquiry-validation";

const subscribe = () => () => {};
const inquiry = partnerContent.inquiry;
const fields: readonly InquiryField[] = inquiry.fields;
const emptyValues: InquiryValues = {
  companyName: "",
  contactPerson: "",
  businessEmail: "",
  countryMarket: "",
  businessType: "",
  interestedProduct: "",
  estimatedQuantity: "",
  packagingPreference: "",
  message: "",
};

export function InquiryForm() {
  const { t } = useLocale();
  const [values, setValues] = useState<InquiryValues>(emptyValues);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [demo, setDemo] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const form = useRef<HTMLFormElement>(null);
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = validateInquiry(values, fields);
    setErrors(next);
    setSubmitted(true);
    setAttempt((value) => value + 1);
    const first = fields.find((field) => next[field.id]);
    setDemo(!first);
    if (first) {
      const control = form.current?.elements.namedItem(first.id);
      if (control instanceof HTMLElement) control.focus();
    }
  }

  return (
    <section
      id="partner-inquiry"
      className="partner-inquiry"
      aria-labelledby="partner-inquiry-title"
    >
      <AssetImage assetId="paperTexture" className="partner-paper" />
      <div className="page-container partner-business-inner partner-inquiry-layout">
        <div>
          <p className="partner-eyebrow">
            <Text>{inquiry.eyebrow}</Text>
          </p>
          <h2 id="partner-inquiry-title" className="partner-section-heading">
            <Text>{inquiry.heading}</Text>
          </h2>
          <p className="partner-intro-text partner-supply-copy">
            <Text>{inquiry.intro}</Text>
          </p>
          <p className="partner-intro-text partner-supply-copy" id="partner-inquiry-disclaimer">
            <Text>{inquiry.disclaimer}</Text>
          </p>
        </div>
        <form
          ref={form}
          className="partner-inquiry-form"
          onSubmit={submit}
          noValidate
          autoComplete="off"
          aria-labelledby="partner-inquiry-title"
          aria-describedby="partner-inquiry-disclaimer partner-inquiry-options"
        >
          <p id="partner-inquiry-options" className="partner-form-notice">
            <Text>{inquiry.optionsNotice}</Text>
          </p>
          <div role="alert" className="partner-form-feedback">
            {submitted && Object.keys(errors).length > 0 && (
              <p key={attempt}>
                <Text>{"Please correct the highlighted fields."}</Text>
              </p>
            )}
          </div>
          <div className="partner-form-grid">
            {fields.map((field) => {
              const id = `partner-${field.id}`;
              const error = errors[field.id];
              const props = {
                id,
                name: field.id,
                required: field.required,
                value: values[field.id],
                "aria-invalid": error ? true : undefined,
                "aria-describedby": error ? `${id}-error` : undefined,
                onChange: (
                  event: React.ChangeEvent<
                    HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
                  >,
                ) => {
                  const next = { ...values, [field.id]: event.target.value };
                  setValues(next);
                  setDemo(false);
                  if (submitted) setErrors(validateInquiry(next, fields));
                },
              };
              return (
                <div
                  key={field.id}
                  className={`partner-form-field${field.control === "textarea" ? " partner-form-wide" : ""}`}
                >
                  <label htmlFor={id}>
                    <Text>{field.label}</Text>
                    <Text>{field.required ? " *" : ""}</Text>
                  </label>
                  {field.control === "select" ? (
                    <select {...props}>
                      <option value="">
                        <Text>{field.placeholder}</Text>
                      </option>
                      {field.options?.map((option) => (
                        <option key={option.value} value={option.value}>
                          <Text>{option.label}</Text>
                        </option>
                      ))}
                    </select>
                  ) : field.control === "textarea" ? (
                    <textarea {...props} rows={5} placeholder={t(field.placeholder)} />
                  ) : (
                    <input {...props} type={field.control} placeholder={t(field.placeholder)} />
                  )}
                  {error && (
                    <p className="partner-field-error" id={`${id}-error`}>
                      <Text>{error}</Text>
                    </p>
                  )}
                </div>
              );
            })}
          </div>
          <button className="partner-inquiry-submit" type="submit" disabled={!ready}>
            <Text>{inquiry.submitLabel}</Text>
          </button>
          <div role="status" className="partner-form-feedback">
            {demo && (
              <p key={attempt}>
                <Text>{inquiry.demoResult}</Text>
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}

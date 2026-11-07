export type InquiryFieldId =
  | "companyName"
  | "contactPerson"
  | "businessEmail"
  | "countryMarket"
  | "businessType"
  | "interestedProduct"
  | "estimatedQuantity"
  | "packagingPreference"
  | "message";

export interface InquiryField {
  readonly id: InquiryFieldId;
  readonly label: string;
  readonly control: "text" | "email" | "select" | "textarea";
  readonly required: boolean;
  readonly placeholder: string;
  readonly options?: readonly { readonly value: string; readonly label: string }[];
}

export type InquiryValues = Record<InquiryFieldId, string>;
export type InquiryErrors = Partial<Record<InquiryFieldId, string>>;

// Native HTML email syntax permits single-label domains and plus tags.
const emailPattern =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?)*$/;

export function validateInquiry(
  values: InquiryValues,
  fields: readonly InquiryField[],
): InquiryErrors {
  const errors: InquiryErrors = {};
  for (const field of fields) {
    const value = values[field.id].trim();
    if (!value) {
      if (field.required) errors[field.id] = "This field is required.";
      continue;
    }
    if (field.control === "email" && !emailPattern.test(value))
      errors[field.id] = "Enter a valid email address.";
    if (field.control === "select" && !field.options?.some((option) => option.value === value))
      errors[field.id] = "Choose one of the demo options.";
  }
  return errors;
}

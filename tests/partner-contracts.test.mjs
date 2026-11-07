import test from "node:test";
import assert from "node:assert/strict";
import { partnerContent } from "../src/content/partner.ts";
import { links } from "../src/content/links.ts";

test("Partner hero preserves approved source copy and owner-approved inquiry anchor", () => {
  assert.deepEqual(partnerContent.hero, {
    eyebrow: "- LAND - PEOPLE - TRADITION",
    heading: "Your partner for Vietnamese specialty rice",
    headingLines: ["Your partner for", "Vietnamese specialty", "rice"],
    description:
      "Explore business opportunities with Bao Minh - from specialty rice sourcing and product selection to distribution and market Adevelopment. Share your requirements and let’s start a conversation.",
    quoteLabel: "REQUEST A QUOTE",
    quoteLinkId: "requestQuote",
  });
  assert.equal(partnerContent.hero.headingLines.join(" "), partnerContent.hero.heading);
  assert.deepEqual(links[partnerContent.hero.quoteLinkId], {
    href: "/partners/#partner-inquiry",
    reservedPath: null,
  });
  assert.deepEqual(links.partners, { href: "/partners/", reservedPath: "/partners/" });
});

test("Partner capabilities keep three ordered records and the editorial caveat", () => {
  assert.deepEqual(partnerContent.capabilitiesSection, {
    eyebrow: "- WHY WORK WITH BAO MINH",
    heading: "Built on rice expertise and local connections.",
    intro:
      "Use this section to introduce capabilities that are supported by current company records, product dossier and supply agreements.",
  });
  assert.deepEqual(partnerContent.capabilities, [
    {
      id: "rice-experience",
      title: "Rice experience",
      description:
        "More than 30 years of experience in Vietnam’s rice sector, as started in company material.",
    },
    {
      id: "specialty-portfolio",
      title: "Specialty portfolio",
      description: "A driver portfolio of specialty and region rice varieties from across Vietnam",
    },
    {
      id: "local-connections",
      title: "Local connections",
      description: "Relationships with growers cooperatives and local agricultural communities.",
    },
  ]);
});

test("Partner models retain four static source records and editorial copy", () => {
  assert.deepEqual(partnerContent.modelsSection, {
    eyebrow: "- PARTNERSHIP MODELS",
    heading: "Let’s grow together.",
    intro:
      "Different market needs call for differnt conversations. Select the partnership type that best describes your business.",
  });
  assert.deepEqual(
    partnerContent.models.map(({ id, title, description }) => [id, title, description]),
    [
      [
        "importer",
        "Importer",
        "Explore Vietnamese rice sourcing for your import market and product portfolio.",
      ],
      [
        "distributors",
        "Distributors",
        "Discuss distribution opportubities and regional market development.",
      ],
      [
        "retail",
        "Retail & Supermarrket",
        "Explore specialty rice products and retail-redy packaging formats.",
      ],
      [
        "food-service",
        "Food service",
        "Discuss rice selection for hotels, restaurants and food-service business",
      ],
    ],
  );
  for (const card of [...partnerContent.models, ...partnerContent.buyerInfo])
    assert.deepEqual(Object.keys(card).sort(), ["description", "id", "title"]);
});

test("Supply storytelling preserves four steps in order and company confirmation disclaimer", () => {
  assert.deepEqual(partnerContent.supply, {
    eyebrow: "- SUPPLY CHAIN CONNECTIONS",
    heading: "From growing communities to market partners.",
    intro:
      "Bao Minh’s agricultural partnership story can be presented as a connected value chain - bringing together farmers, cooperatives, experts, businesses and distribution partners.",
    disclaimer:
      "The diagram below is a simplified storytelling framework. Add operational steps supplier names and volumes only after company confirmation.",
    steps: [
      "Growing regions & farmers",
      "Cooperatives & local partners",
      "Bao Minh & Agricultural experts",
      "Buyers, distributors & retailers",
    ],
  });
});

test("Buyer information keeps three request topics without invented supply values or downloads", () => {
  assert.deepEqual(partnerContent.buyerSection, {
    eyebrow: "- INFORMATION FOR BUYERS",
    heading: "Let’s get specific.",
    intro:
      "For an international B2B website, make product and supply information easy to request and compare.",
  });
  assert.deepEqual(
    partnerContent.buyerInfo.map(({ id, title, description }) => [id, title, description]),
    [
      [
        "catalogue",
        "Product catalogue",
        "Product range, pack sizes, product codes and current availability.",
      ],
      [
        "specifications",
        "Technical specifications",
        "Moisture, broken-rice percentage, grain dimensions and other product-specific parameters.",
      ],
      [
        "logistics",
        "Supply & logistics",
        "Indicative MOQ, lead time, shipment terms and supply capability subject to confirmation.",
      ],
    ],
  );
});

import { validateInquiry } from "../src/content/inquiry-validation.ts";

const fields = partnerContent.inquiry.fields;
const empty = Object.fromEntries(fields.map((field) => [field.id, ""]));
const valid = {
  ...empty,
  companyName: "  Fixture Rice Ltd  ",
  contactPerson: "Demo Buyer",
  businessEmail: " demo+rice@example.test ",
  countryMarket: "Fixture Market",
  businessType: "importer",
  interestedProduct: "st25",
};

test("Inquiry preserves nine labeled controls, six required, copy and explicit demo options", () => {
  assert.deepEqual(
    fields.map((f) => [f.id, f.label, f.control, f.required]),
    [
      ["companyName", "COMPANY NAME", "text", true],
      ["contactPerson", "CONTACT PERSON", "text", true],
      ["businessEmail", "BUSINESS EMAIL", "email", true],
      ["countryMarket", "COUNTRY / MARKET", "text", true],
      ["businessType", "BUSINESS TYPE", "select", true],
      ["interestedProduct", "INTERESTED PRODUCT", "select", true],
      ["estimatedQuantity", "ESTIMATED QUANTITY", "text", false],
      ["packagingPreference", "PACKAGING PREFERENCE", "text", false],
      ["message", "MESSAGES/ REQUIREMENT", "textarea", false],
    ],
  );
  assert.equal(partnerContent.inquiry.eyebrow, "-START A CONVERSATION");
  assert.equal(partnerContent.inquiry.heading, "Request a business quote.");
  assert.equal(
    partnerContent.inquiry.intro,
    "Tell us about your markst, the rice you are looking for and your purchasing requirements.",
  );
  assert.equal(
    partnerContent.inquiry.disclaimer,
    "This website prototype demonstrates the inquiry experience. Form submissions are not connected to Bao Minh’s CRM or email system.",
  );
  assert.equal(partnerContent.inquiry.submitLabel, "SUBMIT INQUIRY");
  assert.equal(partnerContent.inquiry.demoResult, "Demo only. Nothing was sent.");
  assert.match(partnerContent.inquiry.optionsNotice, /Demo options.*Availability is not confirmed/);
  assert.deepEqual(
    fields.find((f) => f.id === "businessType").options,
    partnerContent.models.map((m) => ({ value: m.id, label: m.title })),
  );
  assert.deepEqual(fields.find((f) => f.id === "interestedProduct").options, [
    { value: "st25", label: "ST25 Ruộng Rươi" },
    { value: "seng-cu", label: "Séng Cù Khoáng" },
  ]);
});

test("Inquiry rejects empty and whitespace required values without requiring optional fields", () => {
  const required = fields.filter((f) => f.required).map((f) => f.id);
  assert.deepEqual(Object.keys(validateInquiry(empty, fields)), required);
  assert.deepEqual(
    Object.keys(validateInquiry(Object.fromEntries(fields.map((f) => [f.id, " \t\n "])), fields)),
    required,
  );
  assert.deepEqual(validateInquiry(valid, fields), {});
  assert.deepEqual(
    validateInquiry(
      {
        ...valid,
        message: "Demo line 1\nDemo line 2",
        estimatedQuantity: "Fixture only",
        packagingPreference: "Demo bags",
      },
      fields,
    ),
    {},
  );
  assert.equal(valid.companyName, "  Fixture Rice Ltd  ");
});

test("Inquiry rejects malformed emails and unknown choices; correction/resubmit clears errors", () => {
  for (const email of [
    "bad",
    "a@",
    "@example.test",
    "a b@example.test",
    "a@@example.test",
    "a@.example",
    "a@example..test",
    "a@-example.test",
    "a<b@example.test",
  ])
    assert.equal(
      validateInquiry({ ...valid, businessEmail: email }, fields).businessEmail,
      "Enter a valid email address.",
    );
  for (const email of ["a@b", "name+tag@example.test", "first.last@sub.example.test"])
    assert.deepEqual(validateInquiry({ ...valid, businessEmail: email }, fields), {});
  for (const id of ["businessType", "interestedProduct"])
    assert.equal(
      validateInquiry({ ...valid, [id]: "unknown" }, fields)[id],
      "Choose one of the demo options.",
    );
  assert.deepEqual(validateInquiry(valid, fields), {});
  assert.deepEqual(
    validateInquiry(
      { ...valid, businessType: "food-service", interestedProduct: "seng-cu" },
      fields,
    ),
    {},
  );
});

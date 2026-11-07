import type { InquiryField } from "./inquiry-validation.ts";
import type { LinkId } from "./registry-types.ts";

interface PartnerCard {
  readonly id: string;
  readonly title: string;
  readonly description: string;
}

interface PartnerSection {
  readonly eyebrow: string;
  readonly heading: string;
  readonly intro: string;
}

export interface PartnerContent {
  readonly hero: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly headingLines: readonly [string, string, string];
    readonly description: string;
    readonly quoteLabel: string;
    readonly quoteLinkId: LinkId;
  };
  readonly capabilitiesSection: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly intro: string;
  };
  readonly capabilities: readonly {
    readonly id: string;
    readonly title: string;
    readonly description: string;
  }[];
  readonly modelsSection: PartnerSection;
  readonly models: readonly [PartnerCard, PartnerCard, PartnerCard, PartnerCard];
  readonly supply: PartnerSection & {
    readonly disclaimer: string;
    readonly steps: readonly [string, string, string, string];
  };
  readonly buyerSection: PartnerSection;
  readonly buyerInfo: readonly [PartnerCard, PartnerCard, PartnerCard];
  readonly inquiry: PartnerSection & {
    readonly disclaimer: string;
    readonly optionsNotice: string;
    readonly submitLabel: string;
    readonly demoResult: string;
    readonly fields: readonly InquiryField[];
  };
}

export const partnerContent = {
  hero: {
    eyebrow: "- LAND - PEOPLE - TRADITION",
    heading: "Your partner for Vietnamese specialty rice",
    headingLines: ["Your partner for", "Vietnamese specialty", "rice"],
    description:
      "Explore business opportunities with Bao Minh - from specialty rice sourcing and product selection to distribution and market Adevelopment. Share your requirements and let’s start a conversation.",
    quoteLabel: "REQUEST A QUOTE",
    quoteLinkId: "requestQuote",
  },
  capabilitiesSection: {
    eyebrow: "- WHY WORK WITH BAO MINH",
    heading: "Built on rice expertise and local connections.",
    intro:
      "Use this section to introduce capabilities that are supported by current company records, product dossier and supply agreements.",
  },
  capabilities: [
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
  ],
  modelsSection: {
    eyebrow: "- PARTNERSHIP MODELS",
    heading: "Let’s grow together.",
    intro:
      "Different market needs call for differnt conversations. Select the partnership type that best describes your business.",
  },
  models: [
    {
      id: "importer",
      title: "Importer",
      description: "Explore Vietnamese rice sourcing for your import market and product portfolio.",
    },
    {
      id: "distributors",
      title: "Distributors",
      description: "Discuss distribution opportubities and regional market development.",
    },
    {
      id: "retail",
      title: "Retail & Supermarrket",
      description: "Explore specialty rice products and retail-redy packaging formats.",
    },
    {
      id: "food-service",
      title: "Food service",
      description: "Discuss rice selection for hotels, restaurants and food-service business",
    },
  ],
  supply: {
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
  },
  buyerSection: {
    eyebrow: "- INFORMATION FOR BUYERS",
    heading: "Let’s get specific.",
    intro:
      "For an international B2B website, make product and supply information easy to request and compare.",
  },
  buyerInfo: [
    {
      id: "catalogue",
      title: "Product catalogue",
      description: "Product range, pack sizes, product codes and current availability.",
    },
    {
      id: "specifications",
      title: "Technical specifications",
      description:
        "Moisture, broken-rice percentage, grain dimensions and other product-specific parameters.",
    },
    {
      id: "logistics",
      title: "Supply & logistics",
      description:
        "Indicative MOQ, lead time, shipment terms and supply capability subject to confirmation.",
    },
  ],
  inquiry: {
    eyebrow: "-START A CONVERSATION",
    heading: "Request a business quote.",
    intro:
      "Tell us about your markst, the rice you are looking for and your purchasing requirements.",
    disclaimer:
      "This website prototype demonstrates the inquiry experience. Form submissions are not connected to Bao Minh’s CRM or email system.",
    optionsNotice:
      "Demo options use the partnership models and Product profiles. Availability is not confirmed. Fields marked * are required.",
    submitLabel: "SUBMIT INQUIRY",
    demoResult: "Demo only. Nothing was sent.",
    fields: [
      {
        id: "companyName",
        label: "COMPANY NAME",
        control: "text",
        required: true,
        placeholder: "Your company",
      },
      {
        id: "contactPerson",
        label: "CONTACT PERSON",
        control: "text",
        required: true,
        placeholder: "Full name",
      },
      {
        id: "businessEmail",
        label: "BUSINESS EMAIL",
        control: "email",
        required: true,
        placeholder: "name@company.com",
      },
      {
        id: "countryMarket",
        label: "COUNTRY / MARKET",
        control: "text",
        required: true,
        placeholder: "Country",
      },
      {
        id: "businessType",
        label: "BUSINESS TYPE",
        control: "select",
        required: true,
        placeholder: "Choose business type",
        options: [
          {
            value: "importer",
            label: "Importer",
          },
          {
            value: "distributors",
            label: "Distributors",
          },
          {
            value: "retail",
            label: "Retail & Supermarrket",
          },
          {
            value: "food-service",
            label: "Food service",
          },
        ],
      },
      {
        id: "interestedProduct",
        label: "INTERESTED PRODUCT",
        control: "select",
        required: true,
        placeholder: "Choose product",
        options: [
          {
            value: "st25",
            label: "ST25 Ruộng Rươi",
          },
          {
            value: "seng-cu",
            label: "Séng Cù Khoáng",
          },
        ],
      },
      {
        id: "estimatedQuantity",
        label: "ESTIMATED QUANTITY",
        control: "text",
        required: false,
        placeholder: "e.g. 1X20ft container/monthly volume",
      },
      {
        id: "packagingPreference",
        label: "PACKAGING PREFERENCE",
        control: "text",
        required: false,
        placeholder: "e.g. 5kg retail bags, private label",
      },
      {
        id: "message",
        label: "MESSAGES/ REQUIREMENT",
        control: "textarea",
        required: false,
        placeholder: "Tell us about your market, specifications and requirements......",
      },
    ],
  },
} as const satisfies PartnerContent;

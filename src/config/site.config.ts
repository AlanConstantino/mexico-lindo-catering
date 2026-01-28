/**
 * Site Configuration
 * Update this file to rebrand the application for a different catering business
 */

export const siteConfig = {
  // Business Information
  name: "México Lindo Y Que Rico",
  tagline: "Aquí la panza es primero.",
  description: "We provide quality catering of tacos for all your events.",

  // Contact Information
  phones: [
    "(562) 235-9361",
    "(562) 746-3998"
  ],
  email: "contact@que.rico.catering",

  // Location
  serviceArea: "Greater Los Angeles Area",
  yearsInBusiness: 20,

  // Payment Methods
  paymentMethods: ["Cash", "Check", "Zelle", "CashApp", "Venmo", "Credit Card"],

  // Social Links (optional)
  social: {
    instagram: "",
    facebook: "",
    yelp: "",
  },

  // Branding Colors (also update in tailwind.config.ts)
  colors: {
    primary: "#006341",      // Dark green (header)
    secondary: "#ce1126",    // Red (footer, accents)
    accent: "#a2fbcc",       // Light green (hover states)
    background: "#ffffff",
    text: "#363636",
  },

  // SEO & Metadata
  seo: {
    title: "México Lindo Y Que Rico | Taco Catering Los Angeles",
    description: "Professional taco catering for events in the Greater Los Angeles Area. Over 20 years of experience serving authentic Mexican food.",
    keywords: ["taco catering", "los angeles", "mexican food", "event catering", "party catering"],
  },

  // Language Support
  defaultLocale: "en",
  locales: ["en", "es"],
};

export type SiteConfig = typeof siteConfig;

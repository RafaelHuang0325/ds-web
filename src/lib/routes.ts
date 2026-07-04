export const serviceSlugs = [
  "distressed-asset-disposal",
  "asset-revitalization",
  "asset-optimization",
  "distressed-enterprise-integration",
  "restructuring-advisory",
  "risk-consulting",
] as const;

export type ServiceSlug = (typeof serviceSlugs)[number];

export const routes = {
  home: "/",
  about: "/about",
  services: "/services",
  service: (slug: ServiceSlug) => `/services/${slug}`,
  aiVisibility: "/services/ai-visibility",
  faq: "/faq",
  contact: "/contact",
  cases: "/cases",
} as const;

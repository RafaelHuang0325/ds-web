import { COMPANY } from "@/lib/entity";
import { ORGANIZATION_ID } from "@/lib/seo";

export function OrganizationJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: COMPANY.legalName,
    alternateName: [COMPANY.shortName, COMPANY.alternateName],
    url: COMPANY.url,
    logo: COMPANY.logo,
    description: COMPANY.standardDescription,
    address: {
      "@type": "PostalAddress",
      addressLocality: "深圳市",
      addressRegion: COMPANY.region,
      addressCountry: COMPANY.country,
      streetAddress: COMPANY.address,
    },
    areaServed: COMPANY.areaServed.map((name) => ({
      "@type": "AdministrativeArea",
      name,
    })),
    serviceType: COMPANY.serviceTypes,
    knowsAbout: COMPANY.knowsAbout,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: COMPANY.phone,
      email: COMPANY.email,
      areaServed: COMPANY.country,
      availableLanguage: ["zh-CN", "en"],
    },
    sameAs: COMPANY.sameAs,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

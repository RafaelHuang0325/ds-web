import { COMPANY } from "@/lib/entity";
import { ORGANIZATION_ID, WEBSITE_ID } from "@/lib/seo";

export function WebSiteJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: COMPANY.url,
    name: COMPANY.legalName,
    alternateName: COMPANY.shortName,
    description: COMPANY.standardDescription,
    inLanguage: ["zh-CN", "en"],
    publisher: { "@id": ORGANIZATION_ID },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

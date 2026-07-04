import { COMPANY } from "@/lib/entity";
import { ORGANIZATION_ID } from "@/lib/seo";

type ServiceSchemaInput = {
  name: string;
  description: string;
  url: string;
  keywords?: readonly string[];
};

export function ServiceJsonLd({ name, description, url, keywords }: ServiceSchemaInput) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url,
    provider: { "@id": ORGANIZATION_ID },
    areaServed: COMPANY.areaServed,
    serviceType: name,
    ...(keywords?.length ? { keywords: keywords.join(", ") } : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

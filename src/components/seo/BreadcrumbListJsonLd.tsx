import { absoluteUrl } from "@/lib/seo";

type Crumb = { label: string; href?: string };

export function BreadcrumbListJsonLd({
  items,
  currentPath,
}: {
  items: Crumb[];
  currentPath: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.label,
      item: absoluteUrl(crumb.href ?? currentPath),
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

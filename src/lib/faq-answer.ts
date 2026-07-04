import { COMPANY } from "@/lib/entity";

export type ContactFaqLabels = {
  intro: string;
  companyLabel: string;
  cityLabel: string;
  phoneLabel: string;
  emailLabel: string;
  addressLabel: string;
  suffix: string;
};

export type FaqItem = {
  id?: string;
  q: string;
  a: string;
  bullets?: readonly string[];
};

export function buildContactFaqAnswer(labels: ContactFaqLabels): string {
  return [
    labels.intro,
    `${labels.companyLabel}${COMPANY.legalName}。`,
    `${labels.cityLabel}${COMPANY.city}。`,
    `${labels.phoneLabel}${COMPANY.phone}。`,
    `${labels.emailLabel}${COMPANY.email}。`,
    `${labels.addressLabel}${COMPANY.address}。`,
    labels.suffix,
  ].join("");
}

export function resolveFaqAnswer(
  item: FaqItem,
  contactLabels?: ContactFaqLabels
): string {
  if (item.id === "contact" && contactLabels) {
    return buildContactFaqAnswer(contactLabels);
  }
  return item.a;
}

export function fullFaqAnswer(
  item: FaqItem,
  contactLabels?: ContactFaqLabels
): string {
  const base = resolveFaqAnswer(item, contactLabels);
  if (!item.bullets?.length) return base;
  return `${base} ${item.bullets.join(" ")}`;
}

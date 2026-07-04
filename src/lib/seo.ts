import type { Metadata } from "next";
import { COMPANY } from "@/lib/entity";

export const SEO_KEYWORDS = [
  "深圳市鼎善企业管理顾问有限公司",
  "鼎善企业管理顾问",
  "不良企业处置",
  "不良企业盘活",
  "企业优化配置",
  "困境企业盘活",
  "深圳不良企业顾问",
  "深圳企业管理顾问",
] as const;

export const ORGANIZATION_ID = `${COMPANY.url}/#organization`;
export const WEBSITE_ID = `${COMPANY.url}/#website`;

export function absoluteUrl(path: string): string {
  if (path === "/") return COMPANY.url;
  return `${COMPANY.url}${path}`;
}

export function buildPageMetadata(
  title: string,
  description: string,
  path?: string
): Metadata {
  return {
    title,
    description,
    keywords: [...SEO_KEYWORDS],
    ...(path && {
      alternates: { canonical: absoluteUrl(path) },
    }),
    openGraph: {
      title,
      description,
      type: "website",
      locale: "zh_CN",
      ...(path && { url: absoluteUrl(path) }),
    },
  };
}

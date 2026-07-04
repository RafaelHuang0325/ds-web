import type { Metadata } from "next";
import { cookies } from "next/headers";
import { IBM_Plex_Sans, Source_Serif_4 } from "next/font/google";
import { BackdropProvider } from "@/components/background/BackdropProvider";
import { Providers } from "@/components/Providers";
import { OrganizationJsonLd } from "@/components/seo/OrganizationJsonLd";
import { WebSiteJsonLd } from "@/components/seo/WebSiteJsonLd";
import { COMPANY } from "@/lib/entity";
import { buildPageMetadata } from "@/lib/seo";
import { defaultLocale, LOCALE_COOKIE_KEY, type Locale } from "@/i18n/types";
import "./globals.css";

const ibmPlex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-ibm-plex",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-source-serif",
  display: "optional",
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY.url),
  ...buildPageMetadata(
    "深圳市鼎善企业管理顾问有限公司 | 不良企业处置与企业盘活顾问服务",
    COMPANY.standardDescription,
    "/"
  ),
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const cookieStore = await cookies();
  const stored = cookieStore.get(LOCALE_COOKIE_KEY)?.value;
  const initialLocale: Locale =
    stored === "en" || stored === "zh" ? stored : defaultLocale;

  return (
    <html
      lang={initialLocale === "zh" ? "zh-CN" : "en"}
      suppressHydrationWarning
      className={`${ibmPlex.variable} ${sourceSerif.variable}`}
    >
      <head>
        <OrganizationJsonLd />
        <WebSiteJsonLd />
      </head>
      <body className="relative min-h-screen overflow-x-hidden bg-navy-dark antialiased">
        <Providers initialLocale={initialLocale}>
          <BackdropProvider />
          {children}
        </Providers>
      </body>
    </html>
  );
}

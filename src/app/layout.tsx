import type { Metadata } from "next";
import { Heebo } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { AccessibilityMenu } from "@/components/AccessibilityMenu";
import { AccessibilityStatementModal } from "@/components/AccessibilityStatementModal";
import { PrivacyPolicyModal } from "@/components/PrivacyPolicyModal";
import { CookieBanner } from "@/components/CookieBanner";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { siteConfig } from "@/constants/siteConfig";

const heebo = Heebo({
  subsets: ["latin", "hebrew"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-heebo",
});

const SITE_URL = siteConfig.siteUrl;

/** Social / OG preview — professional photo from `public` */
const OG_IMAGE_PATH = "/adi_levi_pic.jpg";

const SITE_TITLE =
  "עו\"ד עדי לוי | מומחית לדיני מקרקעין, תמ\"א 38 ועסקאות מכר";

const SITE_DESCRIPTION =
  "משרד עורכת דין עדי לוי מתמחה בליווי משפטי מקצועי בעסקאות מקרקעין, יד שנייה, קנייה מקבלן והתחדשות עירונית. ליווי אישי וביטחון משפטי לכל אורך העסקה.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "עדי לוי",
    "עורכת דין",
    "דיני מקרקעין",
    "מקרקעין",
    "תמ״א 38",
    "התחדשות עירונית",
    "עסקאות מכר",
    "קנייה מקבלן",
    "יד שנייה",
    "פינוי בינוי",
    "חולון",
  ],
  authors: [{ name: siteConfig.siteName, url: SITE_URL }],
  creator: siteConfig.siteName,
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    other: [
      {
        rel: "icon",
        url: "/web-app-manifest-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        rel: "icon",
        url: "/web-app-manifest-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    locale: "he_IL",
    url: SITE_URL,
    siteName: siteConfig.siteName,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE_PATH,
        width: 1200,
        height: 630,
        alt: `${siteConfig.siteName} — עורכת דין לדיני מקרקעין`,
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE_PATH,
        alt: `${siteConfig.siteName} — עורכת דין לדיני מקרקעין`,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl" className={heebo.variable}>
      <body className="min-h-screen antialiased font-heebo" suppressHydrationWarning>
        <GoogleAnalytics />
        <div id="main-content">
          <Navbar />
          {children}
        </div>
        <AccessibilityMenu />
        <WhatsAppButton />
        <AccessibilityStatementModal />
        <CookieBanner />
        <PrivacyPolicyModal />
      </body>
    </html>
  );
}

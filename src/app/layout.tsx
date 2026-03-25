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

const heebo = Heebo({
  subsets: ["latin", "hebrew"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-heebo",
});

const SITE_URL = "https://www.roistudio.co.il";
const RLM = "\u200f";
const OG_IMAGE_ABS = "https://www.roistudio.co.il/logo.png";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${RLM}Roi Studio | בונים אתר שמקדם את העסק שלך`,
  description:
    `${RLM}בניית אתרים מהירים ומודרניים, המעוצבים באופן מדויק עם התאמה מלאה לגוגל (SEO) – כל מה שהעסק שלך צריך כדי להתקדם ברשת ולהתחיל להזרים לקוחות.`,
  keywords: [
    "בניית אתרים",
    "בניית אתרי תדמית",
    "SEO",
    "קידום אתרים",
    "עיצוב אתרים",
    "Roi Studio",
    "בניית אתרים לעסקים",
  ],
  authors: [{ name: "Roi Studio", url: SITE_URL }],
  creator: "Roi Studio",
  robots: "index, follow",
  alternates: { canonical: SITE_URL },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon0.svg", type: "image/svg+xml" },
      { url: "/icon1.png", type: "image/png" },
    ],
    apple: "/apple-icon.png",
  },
  manifest: "/manifest.json",
  openGraph: {
    type: "website",
    locale: "he_IL",
    url: SITE_URL,
    siteName: "Roi Studio",
    title: `${RLM}Roi Studio | בונים אתר שמקדם את העסק שלך`,
    description:
      `${RLM}בניית אתרים מהירים ומודרניים, המעוצבים באופן מדויק עם התאמה מלאה לגוגל (SEO) – כל מה שהעסק שלך צריך כדי להתקדם ברשת ולהתחיל להזרים לקוחות.`,
    images: [
      {
        url: OG_IMAGE_ABS,
        width: 1200,
        height: 630,
        alt: "Roi Studio Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${RLM}Roi Studio | בונים אתר שמקדם את העסק שלך`,
    description:
      `${RLM}בניית אתרים מהירים ומודרניים המעוצבים באופן מדויק ומביאים תוצאות.`,
    images: [OG_IMAGE_ABS],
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

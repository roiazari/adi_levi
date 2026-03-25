"use client";

import Script from "next/script";

const GA_MEASUREMENT_ID = "G-625EV39WLE";

/**
 * Google Analytics 4 — loads gtag asynchronously after the page is interactive.
 * Dev-only console log confirms the gtag script loaded (not in production).
 */
export function GoogleAnalytics() {
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
        onLoad={() => {
          if (process.env.NODE_ENV === "development") {
            // eslint-disable-next-line no-console -- intentional dev verification
            console.log("[GA4] gtag.js loaded —", GA_MEASUREMENT_ID);
          }
        }}
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}');
        `}
      </Script>
    </>
  );
}

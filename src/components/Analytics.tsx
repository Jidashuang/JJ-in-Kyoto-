import Script from "next/script";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";

/**
 * Analytics loader.
 *
 *   • Vercel Web Analytics — always on. Cookieless, so no consent banner.
 *     Turn it on for the project in the Vercel dashboard (Analytics tab);
 *     until then its script request fails quietly. Sends nothing in dev.
 *   • Plausible — set NEXT_PUBLIC_PLAUSIBLE_DOMAIN
 *     (and optionally NEXT_PUBLIC_PLAUSIBLE_SCRIPT for self-hosted endpoints)
 *   • Google Analytics 4 — set NEXT_PUBLIC_GA_ID (e.g. "G-XXXX"). GA sets
 *     cookies, which would need a consent banner.
 *
 * If several are configured, all run.
 */

export function Analytics() {
  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  const plausibleScript =
    process.env.NEXT_PUBLIC_PLAUSIBLE_SCRIPT ?? "https://plausible.io/js/script.js";
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <>
      <VercelAnalytics />
      {plausibleDomain && (
        <Script
          strategy="afterInteractive"
          data-domain={plausibleDomain}
          src={plausibleScript}
        />
      )}

      {gaId && (
        <>
          <Script
            strategy="afterInteractive"
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
          />
          <Script id="ga-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaId}');
            `}
          </Script>
        </>
      )}
    </>
  );
}

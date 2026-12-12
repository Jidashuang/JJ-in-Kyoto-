function canonicalOrigin(value: string | undefined) {
  if (!value) return;
  try {
    const url = new URL(value);
    if (url.protocol === "https:" && url.pathname === "/" && !url.username && !url.password &&
        !url.search && !url.hash && url.hostname.includes(".") && !url.hostname.endsWith(".localhost") &&
        !url.hostname.endsWith(".example")) return url.origin;
  } catch { /* The preview must not advertise an unverified canonical domain. */ }
}

const canonical = canonicalOrigin(process.env.NEXT_PUBLIC_SITE_URL);
export const siteIndexable = !!canonical && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production");
export const siteUrl = siteIndexable ? canonical! : "http://localhost:3113";

import type { Metadata } from "next";

export const siteName = "Kyoto by JJ";
export const siteDescription =
  "An edited guide to Kyoto's quieter places — coffee, books, old shops, and rooms worth lingering in.";

/** Drawn by src/app/og-image.png/route.tsx with the same card as the venue pages. */
export const defaultShareImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Kyoto by JJ — a personal city guide",
};

/**
 * Metadata for one page, including its own share preview.
 *
 * In Next a page-level `openGraph` replaces the layout's whole object, so each
 * page sets every field here; otherwise shares fall back to the home page's
 * title and URL. Routes with an `opengraph-image` file pass `ownImage`: leaving
 * the `images` key out is what lets Next attach that file. Twitter cards are
 * filled from these Open Graph fields.
 */
export function pageMetadata({
  title,
  description,
  shareDescription,
  path,
  ownImage = false,
  type = "website",
}: {
  title?: string;
  /** Meta description for search results. */
  description: string;
  /** Shorter line for share previews, when it should match the page's standfirst. */
  shareDescription?: string;
  /** Path from the site root, e.g. "/places/izuju". */
  path: string;
  ownImage?: boolean;
  type?: "website" | "article";
}): Metadata {
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      title: title ? `${title} — ${siteName}` : siteName,
      description: shareDescription ?? description,
      url: path,
      siteName,
      locale: "en_US",
      type,
      ...(ownImage ? {} : { images: [defaultShareImage] }),
    },
  };
}

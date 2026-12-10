import { neighborhoods } from "@/data/neighborhoods";
import { NEIGHBORHOOD_ORDER, neighborhoodJa } from "@/data/neighborhood-display";
import { OG_SIZE, renderOgCard } from "@/lib/og-card";

/**
 * Per-neighborhood social card, pre-rendered at build time via
 * generateImageMetadata. Uses the `hook` one-liner when present.
 */

export const alt = "Neighborhood — Kyoto by JJ";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateImageMetadata() {
  return neighborhoods.map((neighborhood) => ({
    id: neighborhood.slug,
    alt: `${neighborhood.name} — Kyoto by JJ`,
    size,
    contentType,
  }));
}

export default async function NeighborhoodOgImage({ params }: { params: { slug: string } }) {
  const neighborhood = neighborhoods.find((item) => item.slug === params.slug);
  const ja = neighborhoodJa(params.slug);
  const order = NEIGHBORHOOD_ORDER.indexOf(params.slug);

  return renderOgCard({
    kicker: "街 · Neighborhood · north to south",
    number: order >= 0 ? `N.${String(order + 1).padStart(2, "0")}` : "街",
    title: ja ?? neighborhood?.name ?? "Neighborhood",
    subtitle: ja ? neighborhood?.name : undefined,
    quote: neighborhood?.hook ?? neighborhood?.intro,
  });
}

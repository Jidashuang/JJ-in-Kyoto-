import { places } from "@/data/places";
import { neighborhoods } from "@/data/neighborhoods";
import { neighborhoodJa } from "@/data/neighborhood-display";
import { OG_SIZE, renderOgCard } from "@/lib/og-card";

/**
 * Per-place social card, pre-rendered at build time via generateImageMetadata.
 * Default Node runtime (Edge can't combine with static image params).
 */

export const alt = "Place — Kyoto by JJ";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateImageMetadata() {
  return places.map((place) => ({
    id: place.slug,
    alt: `${place.title} — Kyoto by JJ`,
    size,
    contentType,
  }));
}

export default async function PlaceOgImage({ params }: { params: { slug: string } }) {
  const index = places.findIndex((item) => item.slug === params.slug);
  const place = places[index];
  const area = neighborhoods.find((n) => n.slug === place?.neighborhood);
  const ja = place ? neighborhoodJa(place.neighborhood) : undefined;

  return renderOgCard({
    kicker: ["店", place?.category[0], ja, area?.name].filter(Boolean).join(" · "),
    number: index >= 0 ? `NO.${String(index + 1).padStart(3, "0")}` : "",
    title: place?.title ?? "Place",
    subtitle: place?.titleEn,
    quote: place?.essence ?? place?.excerpt,
  });
}

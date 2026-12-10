import { features } from "@/data/features";
import { OG_SIZE, renderOgCard } from "@/lib/og-card";

/**
 * Per-story social card, pre-rendered at build time via generateImageMetadata.
 * Default Node runtime (Edge can't combine with static image params).
 */

export const alt = "Story — Kyoto by JJ";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateImageMetadata() {
  return features.map((feature) => ({
    id: feature.slug,
    alt: `${feature.title} — Kyoto by JJ`,
    size,
    contentType,
  }));
}

export default async function FeatureOgImage({ params }: { params: { slug: string } }) {
  const index = features.findIndex((item) => item.slug === params.slug);
  const feature = features[index];
  const count = feature?.placeSlugs.length ?? 0;

  return renderOgCard({
    kicker: `特集 · Story · ${count} places`,
    number: index >= 0 ? `特集 ${String(index + 1).padStart(2, "0")}` : "特集",
    title: feature?.title ?? "Story",
    subtitle: feature?.subtitle,
    quote: feature?.intro,
  });
}

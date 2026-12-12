import { features } from "@/data/features";
import { cardSize, socialCard } from "@/lib/social-card";

export const alt = "Field Note — Kyoto by JJ";
export const size = cardSize;
export const contentType = "image/png";

export default async function OgImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = features.find(entry => entry.slug === slug);
  return socialCard({ label: "Field Note", title: p ? p.title : "Field Note", description: p ? p.intro : undefined });
}

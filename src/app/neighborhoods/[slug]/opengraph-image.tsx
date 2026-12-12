import { neighborhoods } from "@/data/neighborhoods";
import { cardSize, socialCard } from "@/lib/social-card";

export const alt = "Neighborhood — Kyoto by JJ";
export const size = cardSize;
export const contentType = "image/png";

export default async function OgImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = neighborhoods.find(entry => entry.slug === slug);
  return socialCard({ label: "Neighborhood", title: p ? p.name : "Neighborhood", description: p ? p.hook ?? p.intro : undefined });
}

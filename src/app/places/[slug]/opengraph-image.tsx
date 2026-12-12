import { places } from "@/data/places";
import { cardSize, socialCard } from "@/lib/social-card";

export const alt = "Place — Kyoto by JJ";
export const size = cardSize;
export const contentType = "image/png";

export default async function OgImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = places.find(entry => entry.slug === slug);
  return socialCard({ label: "Place", title: p ? p.title : "Place", description: p ? p.essence ?? p.excerpt : undefined });
}

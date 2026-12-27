import { areas } from "@/lib/field-guide";
import { cardSize, socialCard } from "@/lib/social-card";
import { getVenuePhoto } from "@/lib/venue-photos";

export const alt = "Neighborhood and half-day walk — Kyoto by JJ";
export const size = cardSize;
export const contentType = "image/png";

export default async function OgImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = areas.find(entry => entry.slug === slug);
  if (!a) return socialCard({ label: "Neighborhood", title: "Kyoto by JJ" });
  const photo = a.cover && getVenuePhoto(a.cover.slug);
  return socialCard({
    label: "Neighborhood · Half-day walk",
    title: a.name,
    ja: a.ja,
    description: a.hook ?? a.note,
    photo: photo && { src: photo.src, credit: [photo.creator, photo.license].join(" · ") },
  });
}

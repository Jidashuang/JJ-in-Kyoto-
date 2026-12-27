import { places } from "@/data/places";
import { stopFor } from "@/lib/field-guide";
import { kind } from "@/lib/guide-format";
import { cardSize, socialCard } from "@/lib/social-card";
import { getVenuePhoto } from "@/lib/venue-photos";

export const alt = "Place — Kyoto by JJ";
export const size = cardSize;
export const contentType = "image/png";

// Uses the page's own standfirst, so the preview reads like the page it opens.
export default async function OgImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = places.find(entry => entry.slug === slug);
  if (!p) return socialCard({ label: "Place", title: "Kyoto by JJ" });
  const stop = stopFor(p), photo = getVenuePhoto(slug);
  return socialCard({
    label: [kind(stop), stop.areaName].filter(Boolean).join(" · "),
    title: stop.name,
    ja: p.titleJa,
    description: stop.caption,
    photo: photo && { src: photo.src, credit: [photo.creator, photo.license].join(" · ") },
  });
}

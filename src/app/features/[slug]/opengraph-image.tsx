import { features } from "@/data/features";
import { printLabels, storyStops } from "@/lib/field-guide";
import { cardSize, socialCard } from "@/lib/social-card";
import { getVenuePhoto } from "@/lib/venue-photos";

export const alt = "Story — Kyoto by JJ";
export const size = cardSize;
export const contentType = "image/png";

export default async function OgImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const f = features.find(entry => entry.slug === slug);
  if (!f) return socialCard({ label: "Story", title: "Kyoto by JJ" });
  // The same cover the story page and the story list show.
  const cover = storyStops(f).cover, photo = cover && getVenuePhoto(cover.slug);
  return socialCard({
    label: "Story",
    title: f.title,
    ja: printLabels[f.slug],
    description: f.intro,
    photo: photo && { src: photo.src, credit: [photo.creator, photo.license].join(" · ") },
  });
}

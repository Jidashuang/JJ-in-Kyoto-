import { illustrationIndex } from "@/lib/illustration-index";
import { getVenuePhoto, type VenuePhotoRecord } from "@/lib/venue-photos";

export type VenueIllustrationRecord = Readonly<{
  src: string;
  alt: string;
  sourceUrl: string;
  note: string;
}>;
export type VenueVisual =
  | ({kind: "photo"} & VenuePhotoRecord)
  | ({kind: "illustration"} & VenueIllustrationRecord);

const illustrations: Readonly<Record<string, VenueIllustrationRecord>> = illustrationIndex;
export function getVenueIllustration(slug: string): VenueIllustrationRecord | undefined {
  return Object.hasOwn(illustrations, slug) ? illustrations[slug] : undefined;
}

// Never treat a generated image as a real photo, even where both are present.
// Cards and details share this resolver; photo filters/SEO use only getVenuePhoto.
export function getVenueVisual(slug: string): VenueVisual | undefined {
  const photo = getVenuePhoto(slug);
  if (photo) return { ...photo, kind: "photo" };
  const illustration = getVenueIllustration(slug);
  if (illustration) return { ...illustration, kind: "illustration" };
}

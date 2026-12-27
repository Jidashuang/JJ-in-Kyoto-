import data from "@/data/venue-photos.json";
import details from "@/data/venue-photo-details.json";
import placeholders from "@/data/photo-placeholders.json";

export type VenuePhotoRecord = {
  src: string;
  width: number;
  height: number;
  alt: string;
  creator: string;
  creatorUrl?: string;
  sourceName?: string;
  sourceUrl: string;
  license: string;
  licenseUrl: string;
  note?: string;
};

export const venuePhotos: Readonly<Record<string, VenuePhotoRecord>> = data;

export function getVenuePhoto(slug: string): VenuePhotoRecord | undefined {
  return Object.prototype.hasOwnProperty.call(venuePhotos, slug) ? venuePhotos[slug] : undefined;
}

/** Editorial crop points keep the door, sign or plate in frame on index cards. */
const presentation: Record<string, {label:string; position:string}> = {
  "shizuya-kyoto-station-food": {label:"SIZUYA signature product · branch unspecified",position:"50% 50%"},
  "kyotofu-toyouke-jaya": {label:"Yudofu set · 2009",position:"50% 50%"},
  "okabashi": {label:"Dining room & courtyard · 2010",position:"50% 50%"},
  "barber-higuchi": {label:"Storefront",position:"50% 45%"},
  "rokuyosha-basement": {label:"Entrance",position:"50% 49%"},
  "ippodo-kyoto-main-store": {label:"Storefront",position:"51% 69%"},
  "inoda-coffee-main-store": {label:"Storefront",position:"42% 52%"},
  "francois-kissaten": {label:"Historic storefront · 2008",position:"50% 53%"},
  "funaoka-onsen": {label:"Bathhouse entrance",position:"50% 51%"},
  "smart-coffee": {label:"Food at the café",position:"50% 53%"},
  "kissa-soiree": {label:"Drink at the café",position:"50% 57%"},
  "izuju": {label:"Before renovation · 2008",position:"50% 53%"},
  "kaian-kawamichiya": {label:"Historic entrance · 2008",position:"50% 48%"},
  "kawai-kanjiro-memorial-museum": {label:"Inside the studio",position:"50% 55%"},
  "kiyomizudera": {label:"Temple grounds",position:"50% 48%"},
  "nishiki-market": {label:"Inside the market",position:"50% 52%"},
  "rokkakudo": {label:"Temple entrance",position:"50% 55%"},
  "sanjusangendo": {label:"Temple grounds",position:"50% 49%"},
  "shoseien": {label:"Garden",position:"50% 58%"},
  "toji-koboichi": {label:"Historic market stall · 2007",position:"50% 51%"},
};

export function photoPresentation(slug: string) {
  const cover = presentation[slug] ?? {label:"Venue photo",position:"50% 50%"};
  // Only take a documented capture year. Do not infer one from upload dates.
  const year = getVenuePhoto(slug)?.note?.split("Web-size")[0].match(/\b(?:19|20)\d{2}\b/)?.[0];
  return {...cover, label:year&&!cover.label.includes(year)?cover.label+" · "+year:cover.label, year};
}

const extraPhotos: Readonly<Record<string, VenuePhotoRecord[]>> = details;

export function getExtraVenuePhotos(slug: string): VenuePhotoRecord[] {
  return Object.prototype.hasOwnProperty.call(extraPhotos,slug) ? extraPhotos[slug] : [];
}

const previews: Readonly<Record<string, string>> = placeholders;
/** Tiny blurred preview shown while a local photo loads (scripts/photo-placeholders.mjs). */
export function photoPlaceholder(src: string): string | undefined {
  return Object.hasOwn(previews, src) ? previews[src] : undefined;
}

/**
 * A photo note as readers see it beside the picture. File-handling remarks
 * ("Web-size copy; display may crop.") stay on the credits page only.
 */
export function displayNote(note?: string) {
  return note
    ?.replace(/\s*Web-size (?:copy|version)[.;]?\s*(?:Display may crop|no crop in the photo gallery)\.?/gi, "")
    .replace(/\s*(?:Unmodified \d+-pixel Flickr rendition|Original file, unchanged)\./gi, "")
    .trim() || undefined;
}

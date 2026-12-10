/**
 * Display data for neighborhoods that the content files don't carry:
 * Japanese names and a rough north → south reading order, used wherever the
 * guide lists all areas at once (homepage 街 section, area index).
 */
export const NEIGHBORHOOD_JA: Record<string, string> = {
  kamigamo: "上賀茂",
  murasakino: "紫野",
  demachiyanagi: "出町柳",
  imadegawa: "今出川",
  marutamachi: "丸太町",
  okazaki: "岡崎",
  teramachi: "寺町",
  nakagyo: "中京",
  sakaimachi: "堺町",
  karasuma: "烏丸",
  sanjo: "三条",
  kawaramachi: "河原町",
  gion: "祇園",
  higashiyama: "東山",
  shichijo: "七条",
};

/** Roughly north to south. Slugs missing here sort to the end. */
export const NEIGHBORHOOD_ORDER = Object.keys(NEIGHBORHOOD_JA);

/** The area first-time readers should start from. */
export const START_NEIGHBORHOOD = "kawaramachi";

export function neighborhoodJa(slug: string): string | undefined {
  return NEIGHBORHOOD_JA[slug];
}

export function sortNorthToSouth<T extends { slug: string }>(items: T[]): T[] {
  const rank = (slug: string) => {
    const i = NEIGHBORHOOD_ORDER.indexOf(slug);
    return i === -1 ? Number.MAX_SAFE_INTEGER : i;
  };
  return [...items].sort((a, b) => rank(a.slug) - rank(b.slug));
}

import type { Place } from "@/types/place";

// Only send the directory fields needed by search and My walk to the client.
export type Stop = Pick<Place, "slug" | "title" | "titleJa" | "category" | "address" | "hours" | "tags" | "topPick" | "mapsUrl" | "warning"> & {
  name: string; area: string; areaName: string; caption: string; searchable: string;
};

// Retain closed and unresolved records as references. Do not send a visitor
// to an unverified pin, even if an old bookmark predates the correction.
const references = new Set(["knot-cafe","gallery-kei","aoi-kyoto","oyaji-kyoto","ogawa-udon","hakushokuya-kyoto-station-food"]);
export function isReference(stop: Pick<Stop,"slug" | "warning">) {
  return references.has(stop.slug) && !!stop.warning;
}

export function pin(stop: Pick<Stop, "address" | "title" | "titleJa">) {
  return (stop.titleJa || stop.title) + " " + (stop.address || "Kyoto, Japan");
}

export function locationLink(stop: Stop) {
  return stop.mapsUrl || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(pin(stop));
}

export function walkingLink(stops: Stop[]) {
  if (stops.length < 2) return stops[0] ? locationLink(stops[0]) : "/neighborhoods";
  const query = new URLSearchParams({
    api: "1", travelmode: "walking", origin: pin(stops[0]), destination: pin(stops[stops.length - 1]),
  });
  if (stops.length > 2) query.set("waypoints", stops.slice(1, -1).map(pin).join("|"));
  return "https://www.google.com/maps/dir/?" + query.toString();
}

export function kind(stop: Stop) {
  const label = stop.category.find(c => ["Sento","Sushi","Garden","Temple","Market"].includes(c)) ?? stop.category[0];
  return label === "Cafe" ? "Café" : label;
}

export function countLabel(n: number, noun = "place") {
  return n + " " + noun + (n === 1 ? "" : "s");
}
export function folio(n: number) {return String(n).padStart(2, "0")}

/** Size class for a display title whose longest word would not fit at full size. Capitals count wider. */
export function titleFit(title: string) {
  const longest = Math.max(...title.split(/[\s\-‐–—/]+/).map(word =>
    [...word].reduce((width, ch) => width + (/[A-Z0-9&]/.test(ch) ? 1 : 0.72), 0)));
  return longest > 11 ? "fit-longer" : longest > 9 ? "fit-long" : undefined;
}

export type RouteChoice = {kind:"swap"|"extend"; stop:Stop};
export function routeStops(stops: Stop[], choice: RouteChoice | undefined, selected: boolean) {
  if(!choice || !selected) return stops;
  return [...(choice.kind==="swap" ? stops.slice(0,-1) : stops),choice.stop];
}

// Keep unrelated bookmarks in order. Replace a mutually exclusive stop only
// after the visitor explicitly presses the button describing that change.
export function mergeWalk(saved:string[],selected:string[],scope:string[]) {
  const first=saved.findIndex(id=>scope.includes(id));
  const others=saved.filter(id=>!scope.includes(id));
  const index=first<0?others.length:first;
  return [...others.slice(0,index), ...selected, ...others.slice(index)];
}

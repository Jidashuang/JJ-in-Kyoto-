import { neighborhoods } from "@/data/neighborhoods";
import { places } from "@/data/places";
import { selectPlacesForSurface } from "@/lib/place-display-selectors";
import { getVenuePhoto } from "@/lib/venue-photos";
import { getVenueVisual } from "@/lib/venue-visuals";
import { titleCaseNeighborhood } from "@/lib/place-neighborhood";
import type { Place } from "@/types/place";
import type { Stop } from "@/lib/guide-format";
import type { Feature } from "@/types/feature";

const names: Record<string, string> = {
  "rokuyosha-basement": "Rokuyosha Basement", "hitsuji-kyoto": "Hitsuji", "ippodo-kyoto-main-store": "Ippodo Tea, Kyoto",
  "kotoka-kyoto": "Kotoka", "smart-coffee": "Smart Coffee", "inoda-coffee-main-store": "Inoda Coffee",
  "kissa-soiree": "Kissa Soirée", "francois-kissaten": "Salon de Thé François",
  "ichikawaya-coffee": "Ichikawaya Coffee", "cafe-amazon-kyoto": "Café Amazon",
  "nakagawa-komugiten": "Nakagawa Komugiten", "le-petitmec-omake": "Le Petit Mec Omake", "maruki-seipanjo": "Maruki Seipanjo",
  "sakai-kyoto": "Sakai", "izuju": "Izuju", "okawa-kyoto":"Okawa", "aoi-kyoto":"Aoi", "fuyoen-kyoto":"Fuyoen",
  "taiho-kyoto":"Taiho", "aje-matsubara":"Aje Matsubara", "oyaji-kyoto":"Oyaji",
  "okabashi":"Kyoto Udon Okakita", "kyogoku-kaneyo":"Kyogoku Kaneyo", "kyotofu-toyouke-jaya":"Toyouke Jaya",
  "kaian-kawamichiya":"Misoka-an Kawamichiya",
  "revolution-books-kyoto":"Revolution Books", "bar-licking-chair":"Bar Rocking Chair",
  "kamisoe":"Kamisoe", "aiha":"Aiba", "gallery-kei":"Gallery Kei",
  "kyodo-gangu-hirata":"Kyodo Gangu Hirata", "kaikado":"Kaikado", "tsujiwa-kanaami":"Tsujiwa Kanaami",
  "seikosha":"Seikosha", "mitate-kyoto":"Mitate", "kawai-kanjiro-memorial-museum":"Kawai Kanjiro’s House",
  "gojo-guesthouse-honkan":"Gojo Guesthouse",
  "shizuya-kyoto":"Shizuya Kyoto", "shizuya-kyoto-station-food":"SIZUYA Kyoto Station",
  "allouneno":"Allouneno", "hatsuda-kyoto-station-food":"Hatsuda, Kyoto Station", "ogawa-udon":"Ogawa Udon",
  "wabiya-korekidou-station-food":"Wabiya Korekido, Kyoto Station", "hakushokuya-kyoto-station-food":"Hakushokuya, Kyoto Station",
  "funaoka-onsen":"Funaoka Onsen", "kiyomizudera":"Kiyomizu-dera", "nishiki-market":"Nishiki Market", "rokkakudo":"Rokkaku-do",
  "sanjusangendo":"Sanjusangen-do", "shoseien":"Shosei-en Garden", "toji-koboichi":"Toji Kobo Market",
};

// A route can cross an area boundary. Stops are in walking order, not popularity order.
// A one-stop suggestion has a separate public-space finish, never an invented venue.
type Walk = { ja: string; title: string; time: string; note: string; stops: string[]; finish?: string;
  option?: {kind:"swap"|"extend"; slug:string}; walking?:string;
};
// Broad walking allowances, not live directions. The Sanjo–Shijo stretch
// parallels https://kyotofukoh.jp/walking.html (580 m, ~10 min) plus access.
// Teramachi via City Hall: https://www.smartcoffee.jp/information and
// https://www.ippodo-tea.co.jp/pages/store-kyoto list 1 and 5 minutes from
// station exits. First Higashiyama leg: https://kshouse.jp/articles/kyoto-cafe-j/
// No estimate is shown for legs without a reliable distance or access note.
const walks: Record<string, Walk> = {
  teramachi: { ja:"寺町", title:"From coffee to tea", time:"Morning", note:"Start in the covered arcade with hotcakes. Follow Teramachi north past temple walls to the tea counter just beyond Nijo.", stops:["smart-coffee","ippodo-kyoto-main-store"], walking:"Allow about 10 minutes on foot between stops."},
  kawaramachi: { ja:"河原町", title:"Below street level", time:"Afternoon", note:"Take the stairs down for a doughnut, then follow the Takase canal south. Choose one last cup in a blue room or under a salon ceiling.", stops:["rokuyosha-basement","kissa-soiree"], option:{kind:"swap",slug:"francois-kissaten"}, walking:"Allow about 10–15 minutes on foot to either café."},
  gion: { ja:"祇園", title:"Off the main street", time:"Lunch", note:"Start with pressed sushi. Take the public streets north for an afternoon among art books. Respect private lanes and leave cameras down around residents.", stops:["izuju","books-and-things"]},
  higashiyama: { ja:"東山", title:"Down from the hills", time:"Morning", note:"Climb to the wooden terrace before the day gets busy. On the way down, find a table at Ichikawaya and make a second temple optional.", stops:["kiyomizudera","ichikawaya-coffee"], option:{kind:"extend",slug:"sanjusangendo"}, walking:"Allow about 15–20 minutes on foot from Kiyomizu-dera to the café. The optional extension is extra."},
  karasuma: { ja:"烏丸", title:"A temple in the grid", time:"Late morning", note:"Look for the hexagonal hall between office buildings. Cross the market before turning south towards a design shop inside a temple compound.", stops:["rokkakudo","nishiki-market","d-and-department-kyoto"]},
  demachiyanagi: { ja:"出町柳", title:"Bread at the river fork", time:"Morning", note:"Carry a loaf south from Shimogamo to the meeting of the rivers. Pause at the delta, then cross to the east bank for warm skewers of dango.", stops:["nakagawa-komugiten","kotoka-kyoto"]},
  nakagyo: { ja:"中京", title:"The working grid", time:"Late morning", note:"Compare a woven strainer with the ribs of a paper fan. The last turn leads to a wooden restaurant with an eel grill downstairs.", stops:["tsujiwa-kanaami","aiha","kyogoku-kaneyo"]},
  okazaki: { ja:"岡崎", title:"Udon by the canal", time:"Lunch", note:"Make a bowl of udon the first stop. Follow the canal west into the smaller streets to look for vintage tableware.", stops:["okabashi","soil-kyoto"]},
  murasakino: { ja:"紫野", title:"Paper, wood and water", time:"Late afternoon", note:"Look closely at the printed paper at Kamisoe, browse everyday objects at Lifetime and end at the public bath. Bring a small towel.", stops:["kamisoe","lifetime-kyoto","funaoka-onsen"]},
  sakaimachi: { ja:"堺町", title:"A silver pot of coffee", time:"Morning", note:"Start at the main Inoda room. Walk south along the grid until the smell of grilled fish announces the market.", stops:["inoda-coffee-main-store","nishiki-market"]},
  shichijo: { ja:"七条", title:"From pond to river", time:"Morning", note:"Follow the pond edge in Shosei-en. Take a closer look at the seams of a metal tea caddy, then cross the Kamo for a sandwich.", stops:["shoseien","kaikado","cafe-amazon-kyoto"]},
  marutamachi: { ja:"丸太町", title:"A printed afternoon", time:"Afternoon", note:"Browse the books and zines at Seikosha. Head west to Teramachi, then walk south to the tea counter at Ippodo.", stops:["seikosha","ippodo-kyoto-main-store"]},
  sanjo: { ja:"三条", title:"Along the old shopfronts", time:"Afternoon", note:"Leave the bridge behind for the small shops west of the river. Pass all three coffee houses on the way west along Sanjo. Look up at the second storeys and pick just one place to sit down.", stops:["rokuyosha-basement","smart-coffee","inoda-coffee-main-store"]},
  kamigamo: { ja:"上賀茂", title:"Tools in the north", time:"Afternoon", note:"Give the hardware shelves some time, then leave the quiet residential blocks for a walk towards the shrine grounds.", stops:["bolts-hardware-store"],finish:"Kamigamo Shrine"},
  "kyoto-station": { ja:"京都駅・東寺", title:"South of the tracks", time:"Morning", note:"Leave the station by the Hachijo exit with a SIZUYA sandwich. Walk west to the toy shop in front of Toji's east gate, then into the temple grounds. On the 21st, the Kobo market is on.", stops:["shizuya-kyoto-station-food","kyodo-gangu-hirata"], finish:"Toji temple"},
  imadegawa: { ja:"今出川", title:"From lunch to the delta", time:"Lunch", note:"Start just west of Karasuma for a sit-down lunch. Follow Imadegawa east beside the palace grounds and cross the river for dango.", stops:["fuyoen-kyoto","kotoka-kyoto"]},
};

const districts: Record<string,string> = {
  // Outside the walk areas: placed by street address (checked on OpenStreetMap, Dec 2026).
  "amuca-kyoto":"imadegawa", "bar-licking-chair":"kawaramachi", "mitate-kyoto":"kamigamo",
  "kyotofu-toyouke-jaya":"kitano", "knot-cafe":"kitano", "maruki-seipanjo":"omiya",
  "funaoka-onsen":"murasakino", "sanjusangendo":"higashiyama", "kiyomizudera":"higashiyama",
  "gojo-guesthouse-honkan":"higashiyama", "shoseien":"shichijo", "cafe-amazon-kyoto":"shichijo",
  "rokkakudo":"karasuma", "nishiki-market":"nakagyo", "sakai-kyoto":"nakagyo", "gallery-kei":"teramachi",
  "revolution-books-kyoto":"kawaramachi", "aje-matsubara":"kawaramachi", "beer-pub-takumiya":"karasuma",
  "okawa-kyoto":"karasuma", "le-petitmec-omake":"nakagyo","meditations-kyoto":"marutamachi",
  "taiho-kyoto":"nakagyo","shizuya-kyoto":"shichijo","allouneno":"gojo",
  "kaian-kawamichiya":"sanjo","kawai-kanjiro-memorial-museum":"higashiyama",
};
const captions: Record<string,string> = {
  "kiyomizudera":"A timber terrace suspended over the eastern hills.", "nishiki-market":"Pickles, rolled omelettes and knife shops under a single roof.",
  "sanjusangendo":"A long wooden hall lined with a thousand and one figures of Kannon.", "rokkakudo":"A hexagonal temple among the office towers.",
  "shoseien":"Ponds and stepping stones a short walk from Kyoto Station.", "smart-coffee":"Hotcakes and egg sandwiches in the arcade.",
  "ippodo-kyoto-main-store":"A tea counter on the quieter end of Teramachi.", "izuju":"Pressed mackerel sushi opposite Yasaka Shrine.",
  "francois-kissaten":"Coffee under a vaulted ceiling beside the Takase canal.", "funaoka-onsen":"A neighborhood bathhouse with carved wooden panels.",
  "inoda-coffee-main-store":"White tablecloths and a silver coffee pot at the original Inoda.", "kissa-soiree":"A room in deep blue, with jewel-colored jelly in a glass.",
  "rokuyosha-basement":"House coffee and a doughnut one floor below the street.",
};

export function stopFor(p: Place): Stop {
  const area = districts[p.slug] || neighborhoods.find(a => a.placeSlugs.includes(p.slug))?.slug ||
    (p.slug.includes("station-food") ? "kyoto-station" : p.neighborhood);
  const areaName = neighborhoods.find(a => a.slug === area)?.name ?? titleCaseNeighborhood(area);
  const name = names[p.slug] || p.titleEn || p.title;
  const caption = captions[p.slug] || p.essence || p.excerpt;
  const searchable = [name,p.slug.replaceAll("-", " "), p.title, p.titleJa,p.titleEn,
    p.address, areaName, walks[area]?.ja, caption, p.excerpt,p.curatorNote,p.neighborhood,p.canonicalNeighborhood,
    p.subarea,...p.category,...p.tags,...(p.bestFor??[]),...(p.mood??[])].join(" ");
  return {slug:p.slug, title:p.title, titleJa:p.titleJa,name, area, areaName, caption, searchable,
    category:p.category,address:p.address,hours:p.hours,tags:p.tags,topPick:p.topPick,mapsUrl:p.mapsUrl,warning:p.warning};
}

// Photos that show a shop as it no longer looks stay on the venue's own page,
// where they are dated, and are never used as a cover.
const outdated = new Set(["izuju", "kaian-kawamichiya"]);
export function coverPhoto(slug: string) {
  return outdated.has(slug) ? undefined : getVenuePhoto(slug);
}

export const directory = selectPlacesForSurface(places,"all_places").map(stopFor);
const bySlug = new Map(directory.map(stop=>[stop.slug,stop]));
export function lookup(slugs: string[]) {
  return slugs.flatMap(slug=>{const item=bySlug.get(slug);return item?[item]:[]});
}
// In list order, each neighborhood takes the first picture that no earlier one
// has claimed, so the Neighborhoods grid never shows the same picture twice.
// The detail page uses this cover. Share cards use it when it is a photograph.
const claimedCovers = new Set<string>();
export const areas = neighborhoods.map(area=>{
  const walk = walks[area.slug];
  const stops = lookup(walk.stops);
  const optional = walk.option && bySlug.get(walk.option.slug);
  const choice = walk.option && optional ? {kind:walk.option.kind,stop:optional} : undefined;
  const local = directory.filter(item => item.area === area.slug);
  const cover = freshCover([...local,...stops], claimedCovers);
  if (cover) claimedCovers.add(cover.slug);
  return {...area, ...walk, stops, choice, local, cover};
});
export type Area = typeof areas[number];
export function walkFor(stop: Stop) {
  return areas.find(a=>a.slug===stop.area) ?? areas.find(a=>a.stops.some(item=>item.slug===stop.slug));
}
export function photoFirst(stops:Stop[]) {
  return [...stops].sort((a,b)=>Number(!!getVenuePhoto(b.slug))-Number(!!getVenuePhoto(a.slug)));
}

export function storyStops(story:Feature){
  const stops=lookup(story.placeSlugs);
  // Pick by subject, not just the first image: the Kobo market photo shows
  // an oden stall, whereas this essay discusses the potter’s workroom.
  if(story.slug==="slow-hands"){
    const room=places.find(p=>p.slug==="kawai-kanjiro-memorial-museum"&&getVenuePhoto(p.slug));
    return {stops,cover:room?{...stopFor(room),name:"Kawai Kanjiro’s workroom · 2009"}:undefined};
  }
  return {stops,cover:stops.find(s=>coverPhoto(s.slug))??stops.find(s=>getVenueVisual(s.slug))}
}
/** The first picture among `candidates` not already on the page, photographs before illustrations. */
export function freshCover(candidates:Stop[],used:Set<string>){
  const fresh=candidates.filter(s=>!used.has(s.slug));
  return fresh.find(s=>coverPhoto(s.slug))??fresh.find(s=>getVenueVisual(s.slug));
}
/** A story's usual cover, or its next picture when that one is already on the page. */
export function storyCover(story:Feature,used:Set<string>){
  const {stops,cover}=storyStops(story);
  return cover&&!used.has(cover.slug)?cover:freshCover(stops,used);
}
/** Two-character print labels for each story, used on covers and share cards. */
export const printLabels:Record<string,string>={
  "the-basement-hours":"喫茶", "along-the-river":"川辺", "slow-hands":"工芸",
  "reading-rooms":"本棚", "counters-unchanged":"食堂", "low-lanterns":"夜道", "steam-and-soap":"銭湯"
};

import type { RealNeighborhood } from "@/types/neighborhood-real";

export const realNeighborhoods: RealNeighborhood[] = [
  {
    slug: "kawaramachi",
    name: "Kawaramachi",
    intro:
      "This is Kyoto's warmup neighborhood — not a destination but an entrance. Kawaramachi is where you build a feel for the city before heading anywhere else. The covered arcades, the basement kissaten, the riverside options five minutes east: all of it functions as calibration. Start in the early afternoon, when the stairs to Rokuyosha’s basement lead to hot coffee and doughnuts.",
    hook: "Kyoto's warmup neighborhood — start here, end up anywhere.",
    heroImage: "https://rokuyosha-coffee.com/images/works.png",
    lat: 35.0037,
    lng: 135.7683,
    tags: ["Central", "Classic", "Walkable"],
    bestFor: ["first-time Kyoto days with flexible plans"],
    whenToGo: "early afternoon during kissaten hours",
    halfDayRoute:
      "Start at Rokuyosha after noon. Walk south by the canal to Kissa Soirée or Salon de Thé François.",
    anchorPlaceSlugs: ["rokuyosha-basement", "kissa-soiree", "francois-kissaten"],
    placeSlugs: ["rokuyosha-basement", "kissa-soiree", "francois-kissaten"],
    featured: true,
  },
  {
    slug: "teramachi",
    name: "Teramachi",
    intro:
      "Teramachi runs north to south through central Kyoto, but north of Nijo it becomes a different street entirely. Below that line: covered arcades, souvenir shops, tourist drift. Above it: Ippodo's tea counter and a quieter stretch of old temple walls. Walk in that direction.",
    hook: "North of Nijo it becomes a different street entirely.",
    heroImage:
      "https://www.smartcoffee.jp/wordpress/wp-content/themes/smartcoffee_official_theme/images/bg/bg_information.jpg",
    lat: 35.0091,
    lng: 135.7664,
    tags: ["Classic", "Walkable", "Central"],
    bestFor: ["wandering on foot between multiple stops"],
    whenToGo: "weekday mornings before peak crowds",
    halfDayRoute:
      "Start with hotcakes at Smart Coffee. Follow Teramachi north past the covered arcade to Ippodo for tea.",
    anchorPlaceSlugs: ["smart-coffee", "ippodo-kyoto-main-store"],
    placeSlugs: ["smart-coffee", "ippodo-kyoto-main-store"],
    featured: true,
  },
  {
    slug: "karasuma",
    name: "Karasuma",
    intro:
      "Karasuma is Kyoto's widest modern axis — and also the street where D&DEPARTMENT occupies the grounds of an active Buddhist temple. That combination is the neighborhood's character: contemporary design thinking housed inside centuries-old religious architecture. The container is old; the contents are now.",
    hook: "Contemporary design living inside active devotional architecture.",
    heroImage:
      "https://www.d-department.com/client_info/D_DEPARTMENT/view/userweb/images/store/img_kyoto.jpg?timestamp=1753341081788",
    lat: 35.0027,
    lng: 135.7588,
    tags: ["Central", "Design"],
    bestFor: ["first-time Kyoto days with flexible plans"],
    whenToGo: "weekday afternoons at a slower pace",
    halfDayRoute:
      "Visit D&DEPARTMENT Kyoto inside Bukkoji for objects and a café pause, then walk toward Nishiki Market for a quick browse before settling into a nearby kissaten.",
    anchorPlaceSlugs: ["d-and-department-kyoto"],
    placeSlugs: ["d-and-department-kyoto"],
    featured: true,
  },
  {
    slug: "demachiyanagi",
    name: "Demachiyanagi",
    intro:
      "On Saturday mornings, Demachiyanagi is Kyoto with no agenda. People buy bread from Nakagawa Komugiten and take it to the riverbank. The Kamo splits here and there are benches. WIFE&HUSBAND makes coffee worth lingering over. None of it requires a plan — and that is precisely the point.",
    hook: "Kyoto's Saturday-morning neighborhood — bread, river, no agenda.",
    heroImage:
      "https://static.wixstatic.com/media/e6c411_cf71cbd77b934ee4880df88c7736cb00.png/v1/fit/w_2500,h_1330,al_c/e6c411_cf71cbd77b934ee4880df88c7736cb00.png",
    lat: 35.0271,
    lng: 135.7722,
    tags: ["Scenic", "Local", "Walkable"],
    bestFor: ["everyday local Kyoto over checklist tourism"],
    whenToGo: "late morning through golden hour",
    halfDayRoute:
      "Pick up bread from Nakagawa Komugiten, take it to the riverbank, then walk to WIFE&HUSBAND for coffee and a bench by the water. Finish with sweets at Kotoka.",
    anchorPlaceSlugs: ["wife-and-husband", "kotoka-kyoto", "nakagawa-komugiten"],
    placeSlugs: ["wife-and-husband", "kotoka-kyoto", "nakagawa-komugiten"],
    featured: true,
  },
  {
    slug: "gion",
    name: "Gion",
    intro:
      "Find the lantern on Hanamikoji, photograph it, and then look somewhere else. Gion's real inventory is in the side streets: old pressed-sushi counters, small bars lit from inside old wooden buildings, lanes north and south of the tourist drag that still function as a neighborhood. The main street is a set; the streets beside it are actual Gion.",
    hook: "Find the lantern. Then look away from it.",
    heroImage: "https://www.kyotokan.jp/wp-content/uploads/2021/07/20210810-756A4639-850x567.jpg",
    lat: 35.0036,
    lng: 135.7753,
    tags: ["Historic", "Classic"],
    bestFor: ["classic Kyoto cafés, diners, and long-running shops"],
    whenToGo: "weekday mornings before peak crowds",
    halfDayRoute:
      "Start at Izuju for a pressed-sushi lunch, then wander into Gion's quieter northern lanes for art monographs at Books & Things or a late-afternoon pause at Hitsuji.",
    anchorPlaceSlugs: ["izuju", "books-and-things", "hitsuji-kyoto"],
    placeSlugs: ["izuju", "books-and-things", "hitsuji-kyoto"],
    featured: true,
  },
  {
    slug: "higashiyama",
    name: "Higashiyama",
    intro:
      "Higashiyama at 7am is a different place than Higashiyama at 11am. At 7: empty stone paths, temple bells, fog in the eastern hills, a few cafés already open. At 11: tour groups, crowd management, photographs from every angle. The neighborhood is not different — the time is. Go early. The whole experience depends on it.",
    hook: "Empty at 7am. A different planet by 11.",
    heroImage:
      "https://base-ec2.akamaized.net/images/user/template/ichikawaya/image-Slide1_5d8471d7ce14a.jpg",
    lat: 34.9987,
    lng: 135.779,
    tags: ["Historic", "Scenic", "Walkable"],
    bestFor: ["traditional Kyoto streets, temples, and old-city atmosphere"],
    whenToGo: "weekday mornings before peak crowds",
    halfDayRoute:
      "Begin at Ichikawaya Coffee for an early-morning cup before the Higashiyama lanes fill up, then walk slowly south toward Kiyomizudera.",
    anchorPlaceSlugs: ["ichikawaya-coffee"],
    placeSlugs: ["ichikawaya-coffee"],
    featured: true,
  },
  {
    slug: "nakagyo",
    name: "Nakagyo",
    intro:
      "The working grid — the machiya blocks between Oike and Shijo — is where Kyoto's craft economy still runs on real labour. Tsujiwa Kanaami makes wire goods by hand. Aiba's fans are constructed slowly, season by season. Tourist routes cut through this area but rarely stop. The workshops are there if you know what to look for.",
    hook: "The working grid — craft workshops between the tourist lanes.",
    heroImage: "https://www.tujiwa-kanaami.com/design/tujiwa/images/shop_photo.jpg",
    lat: 35.0108,
    lng: 135.7588,
    tags: ["Central", "Classic", "Walkable"],
    bestFor: ["wandering on foot between multiple stops"],
    whenToGo: "weekday afternoons at a slower pace",
    halfDayRoute:
      "Start at Tsujiwa Kanaami for a wire-goods browse, then walk to Aiba for a fan, and finish with lunch at Kyogoku Kaneyo.",
    anchorPlaceSlugs: ["tsujiwa-kanaami", "aiha", "kyogoku-kaneyo"],
    placeSlugs: ["tsujiwa-kanaami", "aiha", "kyogoku-kaneyo"],
    featured: true,
  },
  {
    slug: "okazaki",
    name: "Okazaki",
    intro:
      "Okazaki runs at a different pace from central Kyoto — lower, slower, with a canal that takes its time. The museums are clustered here, but so is Okakita's udon counter, which has nothing to do with the museums and everything to do with a good midday meal. The half-day combination of canal walk, exhibition, and proper lunch is easy and worth building.",
    hook: "East Kyoto at walking pace — canal, udon, no agenda.",
    heroImage: "https://www.soil-kyoto.com/access/images/img05.jpg",
    lat: 35.0138,
    lng: 135.7824,
    tags: ["Culture", "Calm"],
    bestFor: ["museum-and-cafe combinations"],
    whenToGo: "weekday afternoons at a slower pace",
    halfDayRoute:
      "Lunch at Okakita for udon, then browse Soil Kyoto for vintage objects, before walking the canal toward the Heian Shrine.",
    anchorPlaceSlugs: ["okabashi", "soil-kyoto"],
    placeSlugs: ["okabashi", "soil-kyoto"],
    featured: false,
  },
  {
    slug: "murasakino",
    name: "Murasakino",
    intro:
      "North of the tourist grid, Murasakino is what Kyoto looks like when it stops performing. Residential streets, quiet intersections, a rhythm shaped by commuters and schoolkids rather than itineraries. Kamisoe is the reason to make the trip: a studio-shop making karakami paper by hand. The surrounding neighborhood is the reward for arriving by bus rather than taxi.",
    hook: "What Kyoto looks like when it stops performing.",
    heroImage: "https://kamisoe.com/img/ogp/ogp.jpg",
    lat: 35.0455,
    lng: 135.7438,
    tags: ["Local", "Calm"],
    bestFor: ["everyday local Kyoto over checklist tourism"],
    whenToGo: "weekday afternoons at a slower pace",
    halfDayRoute:
      "Take the bus north to Kamisoe for a paper and craft browse, then walk the surrounding residential lanes before returning south.",
    anchorPlaceSlugs: ["kamisoe"],
    placeSlugs: ["kamisoe"],
    featured: false,
  },
  {
    slug: "sakaimachi",
    name: "Sakaimachi",
    intro:
      "Inoda Coffee has been here since 1940. The main store has white tablecloths, silver coffee pots, formal service, and a room that takes coffee seriously as an act. That proposition — that a cup deserves a good room and real attention — is the whole argument of Sakaimachi. Come in the morning. Take your time.",
    hook: "Morning coffee as a formal proposition.",
    heroImage:
      "https://www.inoda-coffee.co.jp/wordpress/wp-content/uploads/2024/03/65b59a40992b462b8511d091baa7cb1f-730x413.jpg",
    lat: 35.0123,
    lng: 135.7611,
    tags: ["Classic", "Walkable"],
    bestFor: ["classic Kyoto cafés, diners, and long-running shops"],
    whenToGo: "weekday mornings before peak crowds",
    halfDayRoute:
      "Morning coffee and breakfast at Inoda Coffee main store, then walk the surrounding machiya blocks before moving toward the Nishiki market area.",
    anchorPlaceSlugs: ["inoda-coffee-main-store"],
    placeSlugs: ["inoda-coffee-main-store"],
    featured: false,
  },
  {
    slug: "shichijo",
    name: "Shichijo",
    intro:
      "Kaikado has been making tea caddies from tin, copper, and brass since 1875 — by hand, in the same building, using the same methods. It is not a design shop that frames craft behind glass: it is a workshop that happens to be open to the public. That distinction matters. Shichijo is worth the walk from the central grid for this alone.",
    hook: "Where craft is still a workshop, not a showroom.",
    heroImage:
      "https://www.kaikado.jp/wp-content/themes/kaikado/common/information_img/information_img01.jpg",
    lat: 34.9979,
    lng: 135.7676,
    tags: ["Classic"],
    bestFor: ["traditional Kyoto streets, temples, and old-city atmosphere"],
    whenToGo: "weekday mornings before peak crowds",
    halfDayRoute:
      "Visit Kaikado for tea caddies and craft, then head east toward Higashiyama or south along the river.",
    anchorPlaceSlugs: ["kaikado"],
    placeSlugs: ["kaikado"],
    featured: false,
  },
  {
    // Added Dec 2026 so the station food counters and the Toji stops stop
    // showing a placeholder area. Factual copy; JJ to rewrite in their own voice.
    slug: "kyoto-station",
    name: "Kyoto Station & Toji",
    intro:
      "Most visitors arrive at Kyoto Station and leave it as fast as they can. Take the Hachijo exit on the south side instead: the food counters in the station come first, then a short walk west to the old toy shop in front of Toji's east gate and the five-storey pagoda behind it. On the 21st of each month the temple grounds fill with the Kobo market.",
    hook: "Leave by the Hachijo exit — Toji's pagoda is a short walk west.",
    heroImage: "/images/verified-venues/toji-koboichi.jpg",
    lat: 34.9826,
    lng: 135.7531,
    tags: ["South", "Walkable"],
    bestFor: ["a first or last morning near the station"],
    whenToGo: "the 21st of the month, when the Kobo market is on",
    halfDayRoute:
      "Pick up a SIZUYA sandwich at the Hachijo exit. Walk west to Kyodo Gangu Hirata, then go into the Toji grounds.",
    anchorPlaceSlugs: ["shizuya-kyoto-station-food", "kyodo-gangu-hirata", "toji-koboichi"],
    placeSlugs: [
      "shizuya-kyoto-station-food",
      "hatsuda-kyoto-station-food",
      "wabiya-korekidou-station-food",
      "kyodo-gangu-hirata",
      "toji-koboichi",
    ],
    featured: false,
  },
  {
    slug: "marutamachi",
    name: "Marutamachi",
    intro:
      "The Imperial Palace grounds take up a significant piece of central Kyoto, and Marutamachi sits beside that fact without making much of it. Seikosha, one of the most intentional bookstores in the city, treats books as cultural objects worth seeking out — not commodities in a browsing pile. The combination of palace wall and good bookshop, close together and unhurried, is the neighborhood's quiet argument.",
    hook: "Seikosha, the palace wall, and nothing that needs to be rushed.",
    heroImage:
      "https://www.seikosha-books.com/assets/themes/seik-2026-a/img/ogp-image-2021-a.png",
    lat: 35.0195,
    lng: 135.7619,
    tags: ["Local", "Calm"],
    bestFor: ["everyday local Kyoto over checklist tourism"],
    whenToGo: "weekday afternoons at a slower pace",
    halfDayRoute:
      "Browse Seikosha for books and zines, then walk south through the Marutamachi grid toward the Palace grounds for a calm afternoon loop.",
    anchorPlaceSlugs: ["seikosha"],
    placeSlugs: ["seikosha"],
    featured: false,
  },
  {
    slug: "sanjo",
    name: "Sanjo",
    intro:
      "Walk west from Sanjo Bridge and Kyoto's older commercial spine reveals itself one storey above eye level — early-twentieth-century brick facades, narrow wooden shopfronts, and merchant houses that survived modernization intact. Just off the avenue on Aneyakoji, Misoka-an Kawamichiya still serves cold soba in a low-ceilinged wooden room, while Rokuyosha, Smart Coffee, and Inoda's main room sit within ten minutes of each other along the same east–west walk.",
    hook: "Look up at the second storeys — Kyoto's old commercial spine, walked east to west.",
    heroImage:
      "https://www.smartcoffee.jp/wordpress/wp-content/themes/smartcoffee_official_theme/images/bg/bg_information.jpg",
    lat: 35.0098,
    lng: 135.7698,
    tags: ["Classic", "Walkable"],
    bestFor: ["wandering on foot between multiple stops"],
    whenToGo: "weekday afternoons after the midday rush",
    halfDayRoute:
      "Start with soba at Misoka-an Kawamichiya just north of Sanjo, or walk west from the bridge past Rokuyosha, Smart Coffee, and Inoda Coffee, picking one room to sit down.",
    anchorPlaceSlugs: ["kaian-kawamichiya"],
    placeSlugs: ["kaian-kawamichiya"],
    featured: false,
  },
  {
    slug: "kamigamo",
    name: "Kamigamo",
    intro:
      "Far enough north that the design crowd thins to a trickle, Kamigamo is where you find Bolts Hardware Store: a genuine tool and hardware shop curated with real judgement. The selection is small, considered, and functional — not a lifestyle concept with hammers in it. The trip requires effort, which is part of why the shop retains its character.",
    hook: "Far enough north that the design crowd thins to a trickle.",
    heroImage:
      "https://bolts-hardwarestore.com/html/template/bolts/assets/img/common/gnavi_products.png",
    lat: 35.0585,
    lng: 135.7524,
    tags: ["Local"],
    bestFor: ["everyday local Kyoto over checklist tourism"],
    whenToGo: "weekday afternoons at a slower pace",
    halfDayRoute:
      "Take the bus to Kamigamo, browse Bolts Hardware Store, then walk toward the shrine grounds before heading back south.",
    anchorPlaceSlugs: ["bolts-hardware-store"],
    placeSlugs: ["bolts-hardware-store"],
    featured: false,
  },
  {
    slug: "imadegawa",
    name: "Imadegawa",
    intro:
      "The whole argument for Imadegawa is one restaurant. Fuyoen combines Kyoto-style Chinese cooking with Thai dishes in the kind of neighborhood space that does not advertise, does not explain itself, and has been open long enough to be simply assumed by the people who live nearby. That combination, in that room, with that lack of performance, is harder to find than it sounds.",
    hook: "One unexpected restaurant. That's the whole neighborhood, honestly.",
    heroImage: "https://kyoto-fuyouen.jp/system_panel/uploads/images/cover04.jpg",
    lat: 35.0243,
    lng: 135.7588,
    tags: ["Local"],
    bestFor: ["everyday local Kyoto over checklist tourism"],
    whenToGo: "weekday afternoons at a slower pace",
    halfDayRoute:
      "Lunch at Fuyoen, then walk east toward Demachiyanagi for the river.",
    anchorPlaceSlugs: ["fuyoen-kyoto"],
    placeSlugs: ["fuyoen-kyoto"],
    featured: false,
  },
];

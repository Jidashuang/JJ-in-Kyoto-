import type { Feature } from "@/types/feature";

export type RealFeature = Partial<Feature> & {
  slug?: string;
  title?: string;
  placeSlugs?: string[];
};

// Six experiential themes + one optional bath/stay theme.
// Each theme is a *time quality*, not a category.
// Non-overlapping: every place is assigned to at most one theme.
// Cover images follow the convention /images/features/{slug}.jpg — add the
// assets under public/images/features/ when ready. Until then, the features.ts
// builder falls back to /images/features/placeholder.jpg.

export const realFeatures: RealFeature[] = [
  {
    slug: "the-basement-hours",
    title: "The Basement Hours",
    subtitle: "喫茶時間",
    intro:
      "Borrowed time in rooms that stopped at 1950 and never restarted the clock.",
    body:
      "Kissaten is not a café genre — it is a way a room holds time. Kyoto kept the form when most other cities let it go, and the five rooms here are where that grammar is still intact: the stairs down to a basement at Rokuyosha, the silver coffee pots and white china at Inoda, the cool-blue spell of Soirée, the salon ceiling at François that has been in continuous performance since 1934, and the morning hotcake at Smart from 1932.\n\nRead the collection as a single argument about pacing — none of these rooms reward a quick coffee. Sit through one drink. Order a doughnut you don't need. Let the regulars be regulars. The whole proposition is that an hour at a counter is not time wasted but time differently shaped.",
    coverImage: "/images/features/the-basement-hours.jpg",
    kind: "collection",
    tags: ["Kissaten", "Coffee", "Dim Light"],
    placeSlugs: [
      "rokuyosha-basement",
      "smart-coffee",
      "inoda-coffee-main-store",
      "kissa-soiree",
      "francois-kissaten",
    ],
  },
  {
    slug: "along-the-river",
    title: "Along the River",
    subtitle: "川沿い",
    intro:
      "An hour lived at the pace of the Kamo and the Takano.",
    body:
      "Kyoto reads differently from the water level. The Kamo doesn't run through the city so much as set its tempo — the bench rate, the morning jogger pace, the cherry-blossom rate in April, the evening drift across the stepping stones.\n\nThese two stops only make sense with the river as a co-author. WIFE&HUSBAND rents you a picnic basket — thermos, mat, folding stool — so you can carry the café four minutes out to a stretch of grassy bank. Further downstream, Kotoka grills mitarashi dango beside the Demachi delta where the Takano and Kamo meet in a shallow triangle of stones; you cross the bridge, find a rock, and eat the skewers while the glaze is still warm. Neither is destination dining. The river is the destination; the counter happens to stand beside it.",
    coverImage: "/images/features/along-the-river.jpg",
    kind: "collection",
    tags: ["Riverside", "Kamo", "Drift"],
    placeSlugs: [
      "wife-and-husband",
      "kotoka-kyoto",
    ],
  },
  {
    slug: "slow-hands",
    title: "Slow Hands",
    subtitle: "手の仕事",
    intro:
      "Objects made slowly by hands that were trained slowly.",
    body:
      "The Kyoto of wire mesh, tea canisters, paper fans, woodblock paper, seasonal branches, and household ceramics worth keeping. What you take home from these places is not decoration — it is an object shaped by use.\n\nKaikado has been hand-rolling metal tea caddies since 1875; Tsujiwa Kanaami still folds tofu strainers out of brass wire one at a time; Aiba makes Kyoto uchiwa, the flat fans whose ribs stay taut for decades; Kamisoe prints karakami paper with woodblocks slow enough that you smell the pigment before you see the pattern. Up in Shichiku, Mitate arranges wild branches and moss in vessels that were never meant to be vases.\n\nIn Higashiyama, Kawai Kanjiro's house preserves mingei as a lived domestic room rather than a glass case, climbing kiln and all. And on the 21st of every month, the Toji Kobo market opens the same material economy across an entire temple precinct for a single day. Buy one piece. Carry it home. Use it.",
    coverImage: "/images/features/slow-hands.jpg",
    kind: "collection",
    tags: ["Craft", "Workshop", "Objects"],
    placeSlugs: [
      "kaikado",
      "tsujiwa-kanaami",
      "kamisoe",
      "aiha",
      "mitate-kyoto",
      "kawai-kanjiro-memorial-museum",
      "toji-koboichi",
    ],
  },
  {
    slug: "reading-rooms",
    title: "Reading Rooms",
    subtitle: "読む部屋",
    intro:
      "Books, records, objects — the Kyoto that is read rather than eaten.",
    body:
      "Bookshops laid out like essays; a record shop that curates like a small label; a temple shop where looking slowly is the entire offer. These four rooms share a posture: you stand still, the shelves begin to speak, and an hour goes elsewhere.\n\nSeikosha is a bookshop run like a small editorial — a tight table of poetry, photography, independent zines and Kyoto essays laid out like an argument. In Gion, Books & Things sets art monographs alongside ceramic objects, the way a real reader shelves them. Three flights up near Marutamachi, Meditations runs as an ambient and experimental record shop that doubles as its own label. And down on Karasuma, D&DEPARTMENT occupies the grounds of Bukkoji and treats everyday Japanese objects as texts: prefecture-by-prefecture provenance, unhurried browsing, tea beside the temple veranda. Pace these stops one to a half-day; rushing them is the wrong sport.",
    coverImage: "/images/features/reading-rooms.jpg",
    kind: "collection",
    tags: ["Books", "Records", "Design"],
    placeSlugs: [
      "seikosha",
      "books-and-things",
      "meditations-kyoto",
      "d-and-department-kyoto",
    ],
  },
  {
    slug: "counters-unchanged",
    title: "Counters Unchanged",
    subtitle: "変わらぬ席",
    intro:
      "Tables and menus that have barely moved in sixty years.",
    body:
      "Old-school Kyoto eating, read as architecture: the counter itself is the narrative. These are rooms whose shapes predate fashion — Izuju pressing saba-zushi from a glass case opposite Yasaka the way Gion has done for generations, Okakita pouring translucent gold dashi over thin Kyoto-style udon in Okazaki, Kyogoku Kaneyo grilling unagi on the ground floor while the smoke does most of the menu work, Toyouke Jaya serving yudofu sets across from Kitano Tenmangu, and Misoka-an Kawamichiya laying cold soba on lacquer in a low-ceilinged wooden room scented with fresh dashi.\n\nSakai's six-seat counter near Nishiki announces the day's fish in a bowl without printing a menu; Taiho's neighborhood Chinese counter near Nijo keeps families coming back decade after decade. Included alongside them is Ippodo's Teramachi tea counter, because a proper pot of sencha holds time the exact same way a lunch counter does. None of these rooms tries to be of-the-moment. They are of every moment, which is more demanding.",
    coverImage: "/images/features/counters-unchanged.jpg",
    kind: "collection",
    tags: ["Old School", "Counter", "Classics"],
    placeSlugs: [
      "izuju",
      "okabashi",
      "kyogoku-kaneyo",
      "kyotofu-toyouke-jaya",
      "kaian-kawamichiya",
      "sakai-kyoto",
      "taiho-kyoto",
      "ippodo-kyoto-main-store",
    ],
  },
  {
    slug: "low-lanterns",
    title: "Low Lanterns",
    subtitle: "夜、低く",
    intro:
      "Narrow alleys, quiet counters — Kyoto after dusk.",
    body:
      "A small set of evening counters where the door is easy to walk past and the room rewards staying put. Kyoto after dusk has an inverted geometry — what was a shopping axis at noon becomes a residential grid by nine — and these four places belong to that second shift.\n\nBar Rocking Chair keeps classic cocktail discipline under a low wooden ceiling south of Shijo, heavy glass in hand and conversation at a murmur. A few blocks east along Nishi-Kiyamachi, Revolution Books reopens its bookshop as an evening bar, pouring drinks beside whatever spine you pulled off the shelf. Further south on the same canal street, Aje Matsubara has been grilling salt-cured horumon over open fire since 1997, smoke and cold beer doing away with ceremony. And up near Karasuma Oike, Beer Pub Takumiya pours ten taps of regional Japanese craft beer in a calm room free of screens or shouting. Pick one or pair two on foot; they reward an unhurried Tuesday more than a crowded Saturday.",
    coverImage: "/images/features/low-lanterns.jpg",
    kind: "collection",
    tags: ["Bar", "Night", "Counter"],
    placeSlugs: [
      "bar-licking-chair",
      "revolution-books-kyoto",
      "aje-matsubara",
      "beer-pub-takumiya",
    ],
  },
  {
    slug: "steam-and-soap",
    title: "Steam & Soap",
    subtitle: "湯の時間",
    intro:
      "Washing the day off in water that has its own architecture.",
    body:
      "Bathing hours are one of the more honest ways to end a Kyoto day, and Funaoka Onsen is the heritage-building sento where the proposition is most obvious: an entrance corridor of carved wood — battle scenes, gods, detail a public bath has no reason to bother with — followed by cypress, electric, herb, and outdoor stone baths. Going around opening on a weekday means a bath nearly to yourself.\n\nPaired with it are two stays that understand why bathing and rest matter at the end of a long walking day: Len Kyoto Kawaramachi keeps calm rooms above a lively neighborhood café-bar, central enough for late walks back along the Kamo; Gojo Guesthouse preserves an unrenovated wooden machiya near Higashiyama for slower stays on a modest budget. Read the three together as a small ritual — water, room, sleep — and let the day end at the temperature of the bath.",
    coverImage: "/images/features/steam-and-soap.jpg",
    kind: "collection",
    tags: ["Sento", "Stay", "Bath"],
    placeSlugs: [
      "funaoka-onsen",
      "len-kyoto-kawaramachi",
      "gojo-guesthouse-honkan",
    ],
  },
];

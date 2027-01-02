/**
 * The home page is published as a seasonal issue.
 *
 * To start a new issue, add it at the top of `issues` with the day it begins.
 * The newest issue whose `from` date has passed is the one shown. The home page
 * re-renders once a day, so it switches over on that date without a deploy.
 *
 * Every list is in order of preference. The home page never shows the same
 * photograph twice: a place already pictured higher up the page is skipped
 * and the next one is used.
 */
export type Issue = {
  /** First day of the issue in Kyoto, as YYYY-MM-DD. */
  from: string;
  /** On the cover, e.g. "The winter issue · 2026–27" beside 冬号. */
  label: string;
  ja: string;
  /** In section labels, e.g. "01 / The winter shortlist". */
  season: string;
  /** Cover photographs in rotation order. "" is JJ's own photograph of Ginkaku-ji. */
  plates: string[];
  /** Shortlist candidates; the first three with a photograph are shown. */
  picks: string[];
  /** The neighborhood whose half-day walk fills the dark band. */
  walk: string;
  /** Neighborhoods to show; the first three are used. */
  neighborhoods: string[];
  /** Stories to show; the first three are used. */
  stories: string[];
};

export const issues: Issue[] = [
  {
    // Eastern hills, potters' kilns, second-floor bookshops and the monthly temple market.
    from: "2027-09-15",
    label: "The autumn issue · 2027",
    ja: "秋号",
    season: "autumn",
    plates: ["", "kiyomizudera", "kawai-kanjiro-memorial-museum", "toji-koboichi"],
    picks: ["ippodo-kyoto-main-store", "okabashi", "inoda-coffee-main-store", "smart-coffee", "francois-kissaten"],
    walk: "higashiyama",
    neighborhoods: ["kyoto-station", "shichijo", "teramachi", "marutamachi", "murasakino", "kamigamo"],
    stories: ["slow-hands", "reading-rooms", "counters-unchanged", "the-basement-hours", "steam-and-soap"],
  },
  {
    // Cool underground rooms, river breezes, cold plates and evening baths for humid days.
    from: "2027-06-01",
    label: "The summer issue · 2027",
    ja: "夏号",
    season: "summer",
    plates: ["kissa-soiree", "", "funaoka-onsen", "shoseien"],
    picks: ["rokuyosha-basement", "kyotofu-toyouke-jaya", "francois-kissaten", "okabashi", "smart-coffee"],
    walk: "murasakino",
    neighborhoods: ["okazaki", "sanjo", "nakagyo", "demachiyanagi", "kawaramachi", "gion"],
    stories: ["along-the-river", "low-lanterns", "steam-and-soap", "the-basement-hours", "counters-unchanged"],
  },
  {
    // Riverbanks, canal walks and morning counters as the city thaws.
    from: "2027-03-01",
    label: "The spring issue · 2027",
    ja: "春号",
    season: "spring",
    plates: ["", "shoseien", "kiyomizudera", "rokkakudo"],
    picks: ["okabashi", "inoda-coffee-main-store", "ippodo-kyoto-main-store", "smart-coffee", "kyotofu-toyouke-jaya"],
    walk: "demachiyanagi",
    neighborhoods: ["teramachi", "karasuma", "higashiyama", "okazaki", "imadegawa", "sakaimachi"],
    stories: ["along-the-river", "the-basement-hours", "reading-rooms", "slow-hands", "counters-unchanged"],
  },
  {
    // Warm rooms for short days: coffee, tea, a bathhouse and old counters.
    from: "2026-12-01",
    label: "The winter issue · 2026–27",
    ja: "冬号",
    season: "winter",
    plates: ["", "rokuyosha-basement", "funaoka-onsen", "shoseien"],
    picks: ["ippodo-kyoto-main-store", "smart-coffee", "francois-kissaten", "inoda-coffee-main-store", "kissa-soiree", "okabashi"],
    walk: "kawaramachi",
    neighborhoods: ["higashiyama", "kawaramachi", "shichijo", "murasakino", "sakaimachi", "okazaki"],
    stories: ["the-basement-hours", "steam-and-soap", "counters-unchanged", "low-lanterns", "reading-rooms"],
  },
];

/** The issue on the stands on `day`, by the calendar in Kyoto. */
export function currentIssue(day = new Date()) {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tokyo" }).format(day);
  const newestFirst = [...issues].sort((a, b) => b.from.localeCompare(a.from));
  return newestFirst.find(issue => issue.from <= today) ?? newestFirst[newestFirst.length - 1];
}

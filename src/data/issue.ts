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

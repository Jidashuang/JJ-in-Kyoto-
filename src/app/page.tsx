import Link from "next/link";
import { Fragment } from "react";
import { Container } from "@/components/layout/Container";
import { places } from "@/data/places";
import { features } from "@/data/features";
import { neighborhoods } from "@/data/neighborhoods";
import { MOMENTS, getMomentPlaces } from "@/data/moments";
import {
  START_NEIGHBORHOOD,
  neighborhoodJa,
  sortNorthToSouth,
} from "@/data/neighborhood-display";
import { selectHomepagePlaces } from "@/lib/homepage-selection";

/** The place that opens this issue. Falls back to the algorithmic lead. */
const FIRST_STOP_SLUG = "rokuyosha-basement";
/** The story given the long treatment on the homepage. */
const LEAD_STORY_SLUG = "the-basement-hours";

const pad = (n: number) => String(n).padStart(2, "0");

/** The opening of a story body: its first two sentences. */
function opening(text: string | undefined): string | undefined {
  if (!text) return undefined;
  const sentences = text.match(/[^.!?]+[.!?]+(?=\s|$)/g);
  return (sentences ? sentences.slice(0, 2).join("") : text).trim();
}

/** "12:00-23:00 (LO 22:30) / … / closed Wednesdays" → opening + closed line. */
function splitHours(hours: string | undefined) {
  if (!hours) return { open: undefined, closed: undefined };
  const parts = hours.split("/").map((part) => part.trim());
  return {
    open: parts[0]?.replace(/\s*\(.*?\)\s*/g, " ").trim(),
    closed: parts.find((part) => /closed/i.test(part)),
  };
}

type PlaceLike = (typeof places)[number];

export default function HomePage() {
  const areaName = new Map(neighborhoods.map((n) => [n.slug, n.name]));
  const areaOf = (place: PlaceLike) => ({
    ja: neighborhoodJa(place.neighborhood),
    en: areaName.get(place.neighborhood) ?? place.canonicalNeighborhood,
  });
  const placeBySlug = new Map(places.map((place) => [place.slug, place]));
  const firstStop =
    placeBySlug.get(FIRST_STOP_SLUG) ?? selectHomepagePlaces(places).heroLead;
  const firstStopHours = splitHours(firstStop?.hours);

  const leadStory = features.find((f) => f.slug === LEAD_STORY_SLUG) ?? features[0];
  const lede = opening(leadStory?.body);
  const otherStories = features.filter((f) => f.slug !== leadStory?.slug);
  const leadStoryPlaces = (leadStory?.placeSlugs ?? [])
    .map((slug) => placeBySlug.get(slug))
    .filter((place): place is NonNullable<typeof place> => Boolean(place));

  const areas = sortNorthToSouth(neighborhoods);
  const moments = MOMENTS.map((moment) => ({
    moment,
    places: getMomentPlaces(moment).slice(0, 4),
  })).filter((entry) => entry.places.length > 0);

  return (
    <>
      {/* ── 序 Cover ─────────────────────────────────────────────────────── */}
      <Container>
        <section className="flex flex-wrap gap-x-[clamp(32px,5vw,72px)] gap-y-12 border-b border-border py-[clamp(48px,7vw,96px)]">
          <div className="flex shrink-0 items-start gap-4">
            <h1
              className="tategaki m-0 h-[7.9em] font-mincho text-[clamp(44px,5.6vw,84px)] font-extrabold leading-[1.22] tracking-[0.06em]"
              aria-label="京都は、ゆっくり読む。 Kyoto, read slowly."
            >
              京都は、
              <br />
              ゆっくり読む。
            </h1>
            <span className="tategaki pt-1.5 font-sans text-[0.75rem] tracking-[0.3em] text-bengara">
              序 · PREFACE
            </span>
          </div>

          <div className="flex min-w-0 flex-[1_1_380px] flex-col justify-end gap-6">
            <p className="editorial-kicker">No.000 — 序</p>
            <p className="font-serif text-[clamp(2.2rem,4.4vw,3.9rem)] font-normal leading-[1.05] tracking-[-0.01em] text-balance">
              Kyoto, read slowly — one counter, one river bank, one bookshop at a time.
            </p>
            <p className="max-w-[34rem] font-sans text-[1.03rem] leading-[1.8] text-foreground/80">
              Kissaten that never restarted the clock. Workshops you can stand in for
              an hour without buying anything. Bars whose doors are harder to find
              than their reputations. The Kyoto I keep going back to, edited down to
              the places worth a second visit.
            </p>
            <div className="flex flex-wrap gap-x-8 gap-y-2 font-sans text-[0.95rem]">
              <a href="#contents" className="link-ink py-2.5 text-bengara">
                目次を開く — Open the contents ↓
              </a>
              <Link href="/places" className="link-ink py-2.5">
                全店索引 — Full index →
              </Link>
            </div>
          </div>

          {firstStop && (
            <aside className="flex flex-[0_1_300px] flex-col gap-4 self-end border border-foreground p-5">
              <div className="flex justify-between font-sans text-[0.75rem] tracking-[0.1em] text-muted-foreground">
                <span>この号の一軒目</span>
                <span className="text-bengara">NO.001</span>
              </div>
              <Link
                href={`/places/${firstStop.slug}`}
                className="group flex gap-5 border-y border-border py-5"
              >
                <span className="tategaki font-mincho text-[2rem] font-bold leading-[1.15] tracking-[0.06em] transition-colors group-hover:text-bengara">
                  {firstStop.titleJa ?? firstStop.title}
                </span>
                <span className="flex flex-col justify-between gap-4">
                  <span className="font-sans text-[0.8rem] leading-[1.6] text-muted-foreground">
                    {firstStop.titleEn && (
                      <>
                        {firstStop.titleEn}
                        <br />
                      </>
                    )}
                    {[areaOf(firstStop).ja, areaOf(firstStop).en].filter(Boolean).join(" ")}
                  </span>
                  {(firstStop.essence ?? firstStop.excerpt) && (
                    <span className="font-serif text-[1.3rem] italic leading-[1.3]">
                      “{firstStop.essence ?? firstStop.excerpt}”
                    </span>
                  )}
                </span>
              </Link>
              {(firstStopHours.open || firstStopHours.closed) && (
                <div className="flex justify-between gap-3 font-sans text-[0.75rem] text-muted-foreground">
                  <span>{firstStopHours.open}</span>
                  <span className="text-right">{firstStopHours.closed}</span>
                </div>
              )}
            </aside>
          )}
        </section>
      </Container>

      {/* ── 目次 Contents: moments ───────────────────────────────────────── */}
      <Container>
        <section
          id="contents"
          className="scroll-mt-28 border-b border-border py-[clamp(56px,7vw,88px)]"
        >
          <div className="mb-9 flex flex-wrap items-baseline gap-x-7 gap-y-3">
            <h2 className="font-mincho text-[clamp(3rem,5vw,4rem)] font-extrabold leading-none">
              目次
            </h2>
            <p className="font-serif text-[clamp(1.4rem,2.4vw,1.9rem)] italic leading-[1.25] text-foreground/75">
              Eight ways into a Kyoto day — pick by the hour, not the category.
            </p>
          </div>

          <ol className="grid grid-cols-1 gap-x-16 lg:grid-cols-2">
            {moments.map(({ moment, places: momentPlaces }, index) => (
              <li
                key={moment.id}
                className="flex items-baseline gap-5 border-t border-border py-6"
              >
                <span className="min-w-[3.1rem] font-serif text-[2.5rem] leading-none text-bengara">
                  {pad(index + 1)}
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <h3 className="font-serif text-[1.7rem] font-medium leading-[1.15]">
                      {moment.label}
                    </h3>
                    <span className="font-mincho text-[0.9rem] text-muted-foreground">
                      {moment.labelJa}
                    </span>
                  </div>
                  <p className="font-sans text-[0.85rem] leading-[1.65] text-muted-foreground">
                    {moment.hint}
                  </p>
                  <p className="font-sans text-[0.88rem] leading-[1.8]">
                    {momentPlaces.map((place, i) => (
                      <Fragment key={place.slug}>
                        {i > 0 && <span className="px-1.5 text-muted-foreground">·</span>}
                        <Link
                          href={`/places/${place.slug}`}
                          className="whitespace-nowrap underline decoration-border decoration-1 underline-offset-4 transition-colors hover:text-bengara hover:decoration-bengara"
                        >
                          {place.title}
                        </Link>
                      </Fragment>
                    ))}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </Container>

      {/* ── 特集 Lead story + the rest of the issue ──────────────────────── */}
      {leadStory && (
        <Container>
          <section className="border-b border-border py-[clamp(56px,7vw,88px)]">
            <div className="flex flex-wrap gap-[clamp(32px,5vw,64px)]">
              <article className="flex min-w-0 flex-[1_1_440px] flex-col gap-5">
                <p className="editorial-kicker">特集 01 — Story</p>
                <div>
                  <h2 className="font-serif text-[clamp(2.75rem,4.6vw,3.75rem)] font-medium leading-none">
                    {leadStory.title}
                  </h2>
                  {leadStory.subtitle && (
                    <p className="mt-3 font-mincho text-[1.4rem]">{leadStory.subtitle}</p>
                  )}
                </div>
                {lede && (
                  <p className="max-w-[36rem] font-sans text-[1rem] leading-[1.85] text-foreground/85">
                    <span className="float-left pr-2.5 pt-2 font-serif text-[5.1rem] leading-[0.8] text-bengara">
                      {lede.charAt(0)}
                    </span>
                    {lede.slice(1)}
                  </p>
                )}
                <blockquote className="max-w-[36rem] border-y border-border py-5 text-center font-serif text-[1.6rem] italic leading-[1.3]">
                  “{leadStory.intro}”
                </blockquote>
                <Link
                  href={`/features/${leadStory.slug}`}
                  className="link-ink self-start py-2 font-sans text-[0.95rem] text-bengara"
                >
                  Read the story — {leadStoryPlaces.length} rooms →
                </Link>
              </article>

              {leadStoryPlaces.length > 0 && (
                <aside className="flex-[1_1_360px] self-start border border-foreground p-6">
                  <p className="mb-4 font-sans text-[0.75rem] tracking-[0.14em] text-muted-foreground">
                    この特集の店 — IN THIS STORY
                  </p>
                  <ol>
                    {leadStoryPlaces.map((place, i) => (
                      <li key={place.slug} className="border-t border-border first:border-t-0">
                        <Link
                          href={`/places/${place.slug}`}
                          className="group flex items-baseline gap-4 py-3.5"
                        >
                          <span className="w-6 font-serif text-[1.1rem] text-bengara">
                            {i + 1}
                          </span>
                          <span className="flex-1 font-serif text-[1.35rem] leading-[1.2] transition-colors group-hover:text-bengara">
                            {place.title}
                          </span>
                          <span className="font-sans text-[0.75rem] text-muted-foreground">
                            {areaOf(place).ja ?? areaOf(place).en}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ol>
                </aside>
              )}
            </div>

            {otherStories.length > 0 && (
              <div className="mt-[72px]">
                <p className="mb-2 font-sans text-[0.75rem] tracking-[0.14em] text-muted-foreground">
                  この号のほかの特集 — ALSO IN THIS ISSUE
                </p>
                <ul className="grid grid-cols-1 gap-x-12 md:grid-cols-2 lg:grid-cols-3">
                  {otherStories.map((story, i) => (
                    <li key={story.slug} className="border-t border-foreground">
                      <Link
                        href={`/features/${story.slug}`}
                        className="group flex flex-col gap-1.5 pb-7 pt-5"
                      >
                        <span className="flex flex-wrap items-baseline gap-x-3.5">
                          <span className="font-serif text-[1.4rem] text-bengara">
                            {pad(i + 2)}
                          </span>
                          <span className="font-serif text-[1.7rem] font-medium transition-colors group-hover:text-bengara">
                            {story.title}
                          </span>
                          {story.subtitle && (
                            <span className="font-mincho text-[0.9rem] text-muted-foreground">
                              {story.subtitle}
                            </span>
                          )}
                        </span>
                        <span className="font-sans text-[0.9rem] leading-[1.65] text-muted-foreground">
                          {story.intro}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        </Container>
      )}

      {/* ── 街 Neighborhoods, north to south ─────────────────────────────── */}
      <Container>
        <section className="py-[clamp(56px,7vw,88px)]">
          <div className="mb-9 flex flex-wrap items-baseline gap-x-7 gap-y-3">
            <h2 className="font-mincho text-[clamp(3rem,5vw,4rem)] font-extrabold leading-none">
              街
            </h2>
            <p className="font-serif text-[clamp(1.4rem,2.4vw,1.9rem)] italic leading-[1.25] text-foreground/75">
              {areas.length === 15 ? "Fifteen" : areas.length} neighborhoods, north to south.
              Choose one before you choose a list.
            </p>
          </div>

          <ul className="grid grid-cols-2 gap-x-8 sm:grid-cols-3 lg:grid-cols-5">
            {areas.map((area, i) => {
              const isStart = area.slug === START_NEIGHBORHOOD;
              const ja = neighborhoodJa(area.slug);
              return (
                <li
                  key={area.slug}
                  className={
                    isStart
                      ? "border-t-2 border-bengara"
                      : "border-t border-foreground/30"
                  }
                >
                  <Link
                    href={`/neighborhoods/${area.slug}`}
                    className="group flex gap-3.5 pb-7 pt-5"
                  >
                    {ja && (
                      <span
                        className={`tategaki font-mincho text-[1.75rem] font-bold tracking-[0.08em] transition-colors group-hover:text-bengara ${
                          isStart ? "text-bengara" : ""
                        }`}
                      >
                        {ja}
                      </span>
                    )}
                    <span className="flex min-w-0 flex-col gap-1">
                      <span
                        className={`font-sans text-[0.7rem] tracking-[0.14em] ${
                          isStart ? "text-bengara" : "text-muted-foreground"
                        }`}
                      >
                        N.{pad(i + 1)}
                        {isStart && " · START HERE"}
                      </span>
                      <span className="font-serif text-[1.35rem] leading-tight">
                        {area.name}
                      </span>
                      {isStart && area.hook && (
                        <span className="font-sans text-[0.8rem] leading-[1.55] text-muted-foreground">
                          {area.hook}
                        </span>
                      )}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      </Container>

      {/* ── 編集後記 Editor's note ───────────────────────────────────────── */}
      <section className="bg-foreground text-background">
        <Container>
          <div className="flex flex-wrap gap-[clamp(32px,5vw,72px)] py-[clamp(56px,7vw,88px)]">
            <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-5">
              <p className="font-sans text-[0.75rem] tracking-[0.16em] text-[#e3a898]">
                編集後記 — EDITOR&apos;S NOTE
              </p>
              <h2 className="font-serif text-[clamp(2.25rem,4vw,3.25rem)] font-normal italic leading-[1.08]">
                A notebook, not a directory.
              </h2>
              {/* TODO(JJ): replace with your own three or four sentences — when you
                  first went, why only these places, how you use the guide yourself. */}
              <p className="max-w-[35rem] font-sans text-[1rem] leading-[1.85] text-background/80">
                Entries come from repeated visits, careful notes, and selective source
                checks. The goal is orientation with taste, not exhaustive coverage —
                fewer stops, longer stays.
              </p>
              <div className="mt-1 flex items-center gap-3.5">
                <span className="hanko h-12 w-12 border border-[#e3a898] text-[1.05rem]">
                  JJ
                </span>
                <Link href="/about" className="link-ink font-serif text-[1.35rem] italic">
                  — JJ, more in the afterword
                </Link>
              </div>
            </div>

            <div className="flex-[0_1_360px] self-start border border-background/30 p-6">
              <p className="mb-3.5 font-sans text-[0.75rem] tracking-[0.16em] text-[#e3a898]">
                出かける前に — BEFORE YOU GO
              </p>
              <ol className="flex list-decimal flex-col gap-3 pl-5 font-sans text-[0.92rem] leading-[1.65] text-background/80">
                <li>Small shops often close on irregular weekdays.</li>
                <li>Early hours reward calm café and temple stretches.</li>
                <li>Read the stories as tone guides, not strict itineraries.</li>
                <li>Hours change. Check before you go.</li>
              </ol>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

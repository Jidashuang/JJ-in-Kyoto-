import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { StructuredData } from "@/components/StructuredData";
import { places } from "@/data/places";
import { neighborhoods } from "@/data/neighborhoods";
import { neighborhoodJa } from "@/data/neighborhood-display";
import {
  getPlaceNeighborhoodBucket,
  getPlaceNeighborhoodLabel,
} from "@/lib/place-neighborhood";
import { breadcrumbJsonLd, placeJsonLd } from "@/lib/structured-data";

type PlaceT = (typeof places)[number];

export function generateStaticParams() {
  return places.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const place = places.find((p) => p.slug === slug);
  if (!place) return { title: "Place not found" };

  return {
    title: `${place.title} | Places`,
    description: place.excerpt,
  };
}

/* ─── Helpers ────────────────────────────────────────────────────────────── */

const DEFAULT_EXCERPT = "A curated Kyoto listing from the current guide.";
const DEFAULT_BODY =
  "This entry collects the practical notes and editorial context for the place.";

const CJK = /[぀-ヿ㐀-鿿]/;

const pad3 = (n: number) => String(n).padStart(3, "0");
const pad2 = (n: number) => String(n).padStart(2, "0");

const websiteDomain = (url: string) =>
  url.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/.*$/, "");

/** Only JJ's own photographs (local files) are shown; hotlinked shop images are not. */
const isOwnPhoto = (src: string | undefined): src is string =>
  !!src && src.startsWith("/");

const areaName = new Map(neighborhoods.map((n) => [n.slug, n.name]));

function areaOf(place: PlaceT) {
  const known = areaName.has(place.neighborhood);
  return {
    /** False for entries whose neighborhood is still the "kyoto" placeholder. */
    placed: place.neighborhood !== "kyoto",
    en: areaName.get(place.neighborhood) ?? getPlaceNeighborhoodLabel(place),
    ja: neighborhoodJa(place.neighborhood),
    href: known ? `/neighborhoods/${place.neighborhood}` : "/neighborhoods",
  };
}

/** Font size for the vertical name, so long names still fit one or two columns. */
function tategakiSize(name: string) {
  const chars = name.replace(/\s/g, "").length;
  if (chars <= 4) return "text-[clamp(3rem,6vw,4.5rem)]";
  if (chars <= 7) return "text-[clamp(2.6rem,5vw,3.75rem)]";
  return "text-[clamp(2.2rem,4vw,3rem)]";
}

/* ─── Small pieces ───────────────────────────────────────────────────────── */

function Kicker({ ja, en }: { ja: string; en: string }) {
  return (
    <p className="mb-5 font-sans text-[0.75rem] tracking-[0.16em] text-muted-foreground">
      {ja} — {en.toUpperCase()}
    </p>
  );
}

function TicketRow({ ja, en, children }: { ja: string; en: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[4.5rem_1fr] gap-3 border-t border-border py-3.5 first:border-t-0">
      <dt className="flex flex-col font-sans text-[0.7rem] leading-[1.4] tracking-[0.1em] text-muted-foreground">
        <span className="font-mincho text-[0.85rem] tracking-normal text-foreground">{ja}</span>
        {en.toUpperCase()}
      </dt>
      <dd className="min-w-0 break-words font-sans text-[0.9rem] leading-[1.65]">{children}</dd>
    </div>
  );
}

function PlaceList({ items, numbered = false }: { items: PlaceT[]; numbered?: boolean }) {
  return (
    <ol>
      {items.map((item, i) => {
        const area = areaOf(item);
        return (
          <li key={item.slug} className="border-t border-border">
            <Link href={`/places/${item.slug}`} className="group flex items-baseline gap-4 py-4">
              {numbered && (
                <span className="w-7 shrink-0 font-serif text-[1.25rem] text-bengara">
                  {pad2(i + 1)}
                </span>
              )}
              <span className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <span className="font-serif text-[1.4rem] leading-[1.2] transition-colors group-hover:text-bengara">
                    {item.title}
                  </span>
                  <span className="font-sans text-[0.75rem] text-muted-foreground">
                    {[area.ja ?? (area.placed ? area.en : undefined), item.category[0]]
                      .filter(Boolean)
                      .join(" · ")}
                  </span>
                </span>
                {(item.essence ?? item.excerpt) && (
                  <span className="line-clamp-2 font-sans text-[0.85rem] leading-[1.6] text-muted-foreground">
                    {item.essence ?? item.excerpt}
                  </span>
                )}
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

/* ─── Page ───────────────────────────────────────────────────────────────── */

export default async function PlaceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = places.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const place = places[index];

  const area = areaOf(place);
  const number = `NO.${pad3(index + 1)}`;

  // Names: set the Japanese name vertically when there is one.
  const jaName = place.titleJa ?? (CJK.test(place.title) ? place.title : undefined);
  const titleIsJa = jaName === place.title;
  const enName = place.titleEn ?? (titleIsJa ? undefined : place.title);

  // Copy. Placeholder defaults never show.
  const body = place.body?.trim();
  const realBody = body && body !== DEFAULT_BODY ? body : undefined;
  const realExcerpt =
    place.excerpt?.trim() && place.excerpt.trim() !== DEFAULT_EXCERPT
      ? place.excerpt.trim()
      : undefined;
  const standfirst = place.essence ?? realExcerpt;
  const pullQuote = place.curatorNote?.trim() || (place.essence ? realExcerpt : undefined);
  const lede = place.sensory?.trim();
  const bodyParagraphs = realBody ? realBody.split("\n\n") : [];
  const hasArticle = Boolean(lede || pullQuote || bodyParagraphs.length);

  const ownPhotos = [place.heroImage, ...(place.gallery ?? [])].filter(isOwnPhoto);
  const uniquePhotos = [...new Set(ownPhotos)];

  const hoursLines = place.hours?.split("/").map((line) => line.trim()).filter(Boolean) ?? [];
  const goodFor = [...(place.bestFor ?? []), ...(place.mood ?? [])];
  const categoryLine = [
    ...place.category,
    ...place.tags.filter((tag) => tag !== "Top Pick" && !place.category.includes(tag as never)),
  ];

  // Related places.
  const bucket = getPlaceNeighborhoodBucket(place);
  const explicitPairs = (place.pairWith ?? [])
    .map((s) => places.find((p) => p.slug === s))
    .filter((p): p is PlaceT => !!p);
  const pairWith = (
    explicitPairs.length > 0
      ? explicitPairs
      : places.filter(
          (p) =>
            p.slug !== place.slug &&
            getPlaceNeighborhoodBucket(p) !== bucket &&
            p.category.some((c) => place.category.includes(c)),
        )
  ).slice(0, 3);
  const taken = new Set([place.slug, ...pairWith.map((p) => p.slug)]);
  const sameArea = !area.placed ? [] : places
    .filter((p) => !taken.has(p.slug) && getPlaceNeighborhoodBucket(p) === bucket)
    .slice(0, 4);

  const breadcrumbs = [
    { name: "Places", url: "/places" },
    { name: area.en, url: area.href },
    { name: place.title, url: `/places/${place.slug}` },
  ];

  return (
    <>
      <StructuredData data={[placeJsonLd(place), breadcrumbJsonLd(breadcrumbs)]} />

      <Container>
        {/* ── Running head ─────────────────────────────────────────────── */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center justify-between gap-3 border-b border-border py-4 font-sans text-[0.75rem] tracking-[0.1em] text-muted-foreground"
        >
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/places" className="transition-colors hover:text-bengara">
                索引 INDEX
              </Link>
            </li>
            {area.placed && <li aria-hidden="true">/</li>}
            {area.placed && <li>
              <Link href={area.href} className="transition-colors hover:text-bengara">
                {area.ja ? `${area.ja} ` : ""}
                {area.en.toUpperCase()}
              </Link>
            </li>}
          </ol>
          <span className="text-bengara">{number}</span>
        </nav>

        {/* ── Title block ──────────────────────────────────────────────── */}
        <header className="flex flex-wrap items-end gap-x-[clamp(28px,5vw,72px)] gap-y-8 border-b border-border py-[clamp(40px,6vw,80px)]">
          {jaName && (
            <div className="flex shrink-0 items-start gap-3">
              {titleIsJa ? (
                <h1
                  className={`tategaki m-0 max-h-[9em] font-mincho font-extrabold leading-[1.2] tracking-[0.06em] ${tategakiSize(jaName)}`}
                >
                  {jaName}
                </h1>
              ) : (
                <p
                  aria-hidden="true"
                  className={`tategaki m-0 max-h-[9em] font-mincho font-extrabold leading-[1.2] tracking-[0.06em] ${tategakiSize(jaName)}`}
                >
                  {jaName}
                </p>
              )}
              {place.topPick && (
                <span className="hanko h-9 w-9 text-[0.95rem]" title="Editor’s pick">
                  選
                </span>
              )}
            </div>
          )}

          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-5">
            <p className="editorial-kicker">
              {number} — {place.category[0]}
              {area.placed && ` · ${area.ja ? `${area.ja} ` : ""}${area.en}`}
            </p>
            {!titleIsJa && (
              <h1 className="font-serif text-[clamp(2.75rem,6vw,4.75rem)] font-medium leading-[1] tracking-[-0.01em]">
                {place.title}
              </h1>
            )}
            {titleIsJa && enName && (
              <p className="font-serif text-[clamp(1.6rem,2.6vw,2.1rem)] leading-[1.1]">{enName}</p>
            )}
            {!titleIsJa && place.titleEn && place.titleEn !== place.title && (
              <p className="font-sans text-[0.95rem] text-muted-foreground">{place.titleEn}</p>
            )}
            {standfirst && (
              <p className="max-w-[40rem] font-serif text-[clamp(1.6rem,2.8vw,2.25rem)] italic leading-[1.25] text-balance">
                “{standfirst}”
              </p>
            )}
            {categoryLine.length > 0 && (
              <p className="font-sans text-[0.8rem] tracking-[0.06em] text-muted-foreground">
                {categoryLine.join(" · ")}
              </p>
            )}
          </div>
        </header>

        {/* ── Article + ticket ─────────────────────────────────────────── */}
        <div className="flex flex-wrap gap-x-[clamp(32px,5vw,80px)] gap-y-12 py-[clamp(48px,6vw,80px)]">
          <article className="min-w-0 flex-[1_1_480px]">
            {uniquePhotos.length > 0 && (
              <figure className="mb-10">
                <div className="relative aspect-[3/2] w-full overflow-hidden">
                  <Image
                    src={uniquePhotos[0]}
                    alt={place.title}
                    fill
                    sizes="(min-width: 1024px) 720px, 100vw"
                    className="object-cover"
                    priority
                  />
                </div>
                <figcaption className="mt-2.5 font-sans text-[0.75rem] tracking-[0.06em] text-muted-foreground">
                  Fig. 1 — {place.title}
                  {area.ja ? `, ${area.ja}` : ""}
                </figcaption>
              </figure>
            )}

            {lede && (
              <p className="max-w-[38rem] font-sans text-[1.06rem] leading-[1.9]">
                <span className="float-left pr-3 pt-2 font-serif text-[5.25rem] leading-[0.78] text-bengara">
                  {lede.charAt(0)}
                </span>
                {lede.slice(1)}
              </p>
            )}

            {pullQuote && (
              <blockquote className="my-10 max-w-[38rem] border-y border-border py-6 text-center font-serif text-[clamp(1.4rem,2.4vw,1.75rem)] italic leading-[1.35]">
                “{pullQuote}”
              </blockquote>
            )}

            {bodyParagraphs.length > 0 && (
              <div>
                {!pullQuote && lede && <div className="my-8 h-px w-10 bg-foreground" />}
                <h2 className="mb-4 font-sans text-[0.75rem] font-medium tracking-[0.16em] text-bengara">
                  なぜ行くか — WHY GO
                </h2>
                <div className="max-w-[38rem] space-y-5 font-sans text-[1rem] leading-[1.9] text-foreground/85">
                  {bodyParagraphs.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </div>
            )}

            {!hasArticle && (
              <p className="max-w-[38rem] font-sans text-[1rem] leading-[1.9] text-muted-foreground">
                A short entry for now — the practical notes are alongside.
              </p>
            )}

            {uniquePhotos.length > 1 && (
              <div className="mt-12 grid grid-cols-2 gap-4">
                {uniquePhotos.slice(1, 5).map((src, i) => (
                  <figure key={src}>
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={src}
                        alt={`${place.title}, photograph ${i + 2}`}
                        fill
                        sizes="(min-width: 1024px) 360px, 50vw"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="mt-2 font-sans text-[0.7rem] tracking-[0.06em] text-muted-foreground">
                      Fig. {i + 2}
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
          </article>

          {/* The ticket: everything practical, in one framed stub. */}
          <aside className="flex-[1_1_300px] self-start lg:sticky lg:top-32 lg:max-w-[360px]">
            <div className="border border-foreground bg-card">
              <div className="flex items-baseline justify-between border-b border-dashed border-foreground/50 px-5 py-3.5 font-sans text-[0.72rem] tracking-[0.12em]">
                <span>来店メモ — BEFORE YOU GO</span>
                <span className="text-bengara">{number}</span>
              </div>

              {place.tip && (
                <div className="border-b border-dashed border-foreground/50 px-5 py-4">
                  <p className="mb-1.5 font-sans text-[0.7rem] tracking-[0.14em] text-bengara">
                    行くなら — GO WHEN
                  </p>
                  <p className="font-sans text-[0.9rem] leading-[1.7]">{place.tip}</p>
                </div>
              )}

              <dl className="px-5 py-1">
                {area.placed && <TicketRow ja="街" en="Area">
                  <Link href={area.href} className="link-ink">
                    {area.ja ? `${area.ja} ` : ""}
                    {area.en}
                  </Link>
                  {place.subarea && (
                    <span className="block text-muted-foreground">{place.subarea}</span>
                  )}
                </TicketRow>}
                {place.address && (
                  <TicketRow ja="住所" en="Address">
                    {place.address}
                  </TicketRow>
                )}
                {hoursLines.length > 0 && (
                  <TicketRow ja="時間" en="Hours">
                    {hoursLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </TicketRow>
                )}
                {place.visitTime && (
                  <TicketRow ja="頃合" en="Best time">
                    {place.visitTime}
                  </TicketRow>
                )}
                {place.stayLength && (
                  <TicketRow ja="滞在" en="Stay">
                    {place.stayLength}
                  </TicketRow>
                )}
                {place.price && (
                  <TicketRow ja="値段" en="Price">
                    {place.price}
                  </TicketRow>
                )}
                {place.reservation && (
                  <TicketRow ja="予約" en="Booking">
                    {place.reservation}
                  </TicketRow>
                )}
                {goodFor.length > 0 && (
                  <TicketRow ja="向き" en="Good for">
                    {goodFor.join(" · ")}
                  </TicketRow>
                )}
              </dl>

              {(place.mapsUrl || place.website) && (
                <div className="flex flex-col border-t border-foreground">
                  {place.mapsUrl && (
                    <a
                      href={place.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-12 items-center justify-between bg-foreground px-5 font-sans text-[0.9rem] text-background transition-colors hover:bg-bengara"
                    >
                      <span>地図 — Open in Maps</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  {place.website && (
                    <a
                      href={place.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-12 items-center justify-between px-5 font-sans text-[0.9rem] transition-colors hover:text-bengara"
                    >
                      <span className="truncate">{websiteDomain(place.website)}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              )}
            </div>
            <p className="mt-3 font-sans text-[0.72rem] leading-[1.6] text-muted-foreground">
              Hours and closing days change. Please check before you go.
            </p>
          </aside>
        </div>
      </Container>

      {/* ── Onward ───────────────────────────────────────────────────── */}
      {(pairWith.length > 0 || sameArea.length > 0) && (
        <section className="border-t-[3px] border-double border-foreground">
          <Container>
            <div className="grid grid-cols-1 gap-x-16 gap-y-12 py-[clamp(48px,6vw,80px)] lg:grid-cols-2">
              {pairWith.length > 0 && (
                <div>
                  <Kicker ja="合わせて" en="Pair it with" />
                  <PlaceList items={pairWith} numbered />
                </div>
              )}
              {sameArea.length > 0 && (
                <div>
                  <Kicker
                    ja={area.ja ? `同じ街で · ${area.ja}` : "同じ街で"}
                    en={`Also in ${area.en}`}
                  />
                  <PlaceList items={sameArea} />
                  <Link
                    href={area.href}
                    className="link-ink mt-5 inline-block font-sans text-[0.9rem] text-bengara"
                  >
                    The {area.en} page →
                  </Link>
                </div>
              )}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}

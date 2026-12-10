"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Container } from "@/components/layout/Container";
import { Tag } from "@/components/ui/Tag";
import { PLACE_CATEGORIES, PLACE_INTENT_GROUPS } from "@/data/place-taxonomy";
import { places } from "@/data/places";
import { neighborhoodJa } from "@/data/neighborhood-display";
import { selectPlacesForSurface } from "@/lib/place-display-selectors";
import {
  getPlaceNeighborhoodBucket,
  getPlaceNeighborhoodLabel,
  titleCaseNeighborhood,
} from "@/lib/place-neighborhood";

const ALL_OPTION = "All";
const ALL_INTENT = "all-intents";

const CATEGORY_OPTIONS = [ALL_OPTION, ...PLACE_CATEGORIES] as const;

function resolveAreaLabel(params: {
  neighborhood: string;
  canonicalNeighborhood?: string;
  subarea?: string;
}) {
  const canonical =
    params.canonicalNeighborhood?.trim() ||
    titleCaseNeighborhood(params.neighborhood);
  const subarea = params.subarea?.trim();

  return {
    canonical,
    subarea,
    label: subarea ? `${canonical} · ${subarea}` : canonical,
  };
}

type PlaceCardProps = {
  slug: string;
  title: string;
  titleEn?: string;
  category: string[];
  neighborhood: string;
  canonicalNeighborhood?: string;
  subarea?: string;
  essence?: string;
  excerpt: string;
  topPick: boolean;
};

const numberBySlug = new Map(
  places.map((place, i) => [place.slug, `NO.${String(i + 1).padStart(3, "0")}`]),
);

/** One row of the 索引: number, name, area, category, a line of description. */
function PlaceRow({
  slug,
  title,
  titleEn,
  category,
  neighborhood,
  canonicalNeighborhood,
  subarea,
  essence,
  excerpt,
  topPick,
}: PlaceCardProps) {
  const placed = neighborhood !== "kyoto";
  const area = resolveAreaLabel({ neighborhood, canonicalNeighborhood, subarea });
  const ja = placed ? neighborhoodJa(neighborhood) : undefined;
  const line = essence?.trim() || excerpt;

  return (
    <li className="border-t border-border">
      <Link href={`/places/${slug}`} className="group flex items-baseline gap-5 py-5">
        <span className="w-16 shrink-0 font-sans text-[0.72rem] tracking-[0.1em] text-bengara">
          {numberBySlug.get(slug)}
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-1.5">
          <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <span className="flex items-baseline gap-2.5">
              <span className="font-serif text-[1.55rem] leading-[1.15] transition-colors group-hover:text-bengara">
                {title}
              </span>
              {topPick && (
                <span className="hanko h-5 w-5 text-[0.65rem]" title="Editor’s pick">
                  選
                </span>
              )}
            </span>
            <span className="font-sans text-[0.75rem] text-muted-foreground">
              {[placed ? (ja ? `${ja} ${area.canonical}` : area.canonical) : undefined, category[0]]
                .filter(Boolean)
                .join(" · ")}
            </span>
          </span>
          {titleEn && titleEn !== title && (
            <span className="font-sans text-[0.8rem] text-muted-foreground">{titleEn}</span>
          )}
          {line && (
            <span className="line-clamp-2 font-sans text-[0.88rem] leading-[1.65] text-foreground/75">
              {line}
            </span>
          )}
        </span>
      </Link>
    </li>
  );
}

type FilterSelectProps = {
  label: string;
  value: string;
  options: Array<{ value: string; label: string }>;
  onChange: (value: string) => void;
};

function FilterSelect({ label, value, options, onChange }: FilterSelectProps) {
  return (
    <label className="flex min-w-[180px] flex-col gap-2">
      <span className="label-xs text-muted-foreground/70">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-9 rounded-sm border border-border bg-background px-3 text-sm font-sans text-foreground outline-none transition-colors focus:border-foreground/40"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

type EmptyStateProps = {
  onReset: () => void;
};

function EmptyState({ onReset }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-sm border border-border border-dashed py-24 text-center">
      <p className="font-serif text-2xl text-muted-foreground">
        No places match your filters.
      </p>
      <p className="max-w-md font-sans text-sm text-muted-foreground/70">
        Try broadening your search, changing one of the filters, or clearing all
        selections.
      </p>
      <button
        onClick={onReset}
        className="rounded-sm border border-border px-4 py-2 font-sans text-xs uppercase tracking-[0.08em] transition-colors hover:border-foreground/40"
      >
        Reset filters
      </button>
    </div>
  );
}

export default function PlacesClientPage() {
  const [query, setQuery] = useState("");
  const [selectedIntent, setSelectedIntent] =
    useState<string>(ALL_INTENT);
  const [selectedCategory, setSelectedCategory] = useState<string>(ALL_OPTION);
  const [selectedNeighborhood, setSelectedNeighborhood] =
    useState<string>(ALL_OPTION);
  const [selectedTag, setSelectedTag] = useState<string>(ALL_OPTION);
  const visiblePlaces = useMemo(
    () => selectPlacesForSurface(places, "all_places"),
    [],
  );

  const neighborhoodOptions = useMemo(() => {
    const byBucket = new Map<string, string>();
    visiblePlaces.forEach((place) => {
      byBucket.set(
        getPlaceNeighborhoodBucket(place),
        getPlaceNeighborhoodLabel(place),
      );
    });

    return [
      { value: ALL_OPTION, label: ALL_OPTION },
      ...Array.from(byBucket.entries())
        .map(([value, label]) => ({ value, label }))
        .sort((a, b) => a.label.localeCompare(b.label)),
    ];
  }, [visiblePlaces]);

  const tagOptions = useMemo(() => {
    const unique = Array.from(
      new Set(visiblePlaces.flatMap((place) => place.tags)),
    ).sort((a, b) => a.localeCompare(b));
    return [ALL_OPTION, ...unique];
  }, [visiblePlaces]);

  const filteredPlaces = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    const selectedIntentConfig = PLACE_INTENT_GROUPS.find(
      (intent) => intent.id === selectedIntent,
    );

    return visiblePlaces.filter((place) => {
      const matchesIntent =
        selectedIntent === ALL_INTENT ||
        (!selectedIntentConfig
          ? true
          : (selectedIntentConfig.topPick && place.topPick) ||
            selectedIntentConfig.categories?.some((category) =>
              place.category.includes(category),
            ) ||
            selectedIntentConfig.tags?.some((tag) => place.tags.includes(tag)));

      const matchesQuery =
        normalizedQuery.length === 0 ||
        [
          place.title,
          place.titleJa ?? "",
          place.excerpt,
          place.curatorNote ?? "",
          place.neighborhood,
          place.canonicalNeighborhood ?? "",
          place.subarea ?? "",
          ...place.category,
          ...place.tags,
          ...(place.bestFor ?? []),
          ...(place.mood ?? []),
        ]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery);

      const matchesCategory =
        selectedCategory === ALL_OPTION ||
        place.category.includes(selectedCategory as (typeof place.category)[number]);

      const matchesNeighborhood =
        selectedNeighborhood === ALL_OPTION ||
        getPlaceNeighborhoodBucket(place) === selectedNeighborhood;

      const matchesTag =
        selectedTag === ALL_OPTION ||
        place.tags.includes(selectedTag as (typeof place.tags)[number]);

      return (
        matchesIntent &&
        matchesQuery &&
        matchesCategory &&
        matchesNeighborhood &&
        matchesTag
      );
    });
  }, [
    query,
    selectedIntent,
    selectedCategory,
    selectedNeighborhood,
    selectedTag,
    visiblePlaces,
  ]);

  const resetFilters = () => {
    setQuery("");
    setSelectedIntent(ALL_INTENT);
    setSelectedCategory(ALL_OPTION);
    setSelectedNeighborhood(ALL_OPTION);
    setSelectedTag(ALL_OPTION);
  };

  return (
    <>
      <Container>
        <section className="border-b border-border py-[clamp(48px,6vw,80px)]">
          <div className="flex flex-wrap items-baseline gap-x-7 gap-y-3">
            <h1 className="font-mincho text-[clamp(3rem,5vw,4rem)] font-extrabold leading-none">
              索引
            </h1>
            <p className="font-serif text-[clamp(1.4rem,2.4vw,1.9rem)] italic leading-[1.25] text-foreground/75">
              Every place in this issue, in the order it was filed.
            </p>
          </div>
          <p className="mt-5 max-w-[36rem] font-sans text-[0.95rem] leading-[1.8] text-muted-foreground">
            Start with a kind of stop, then narrow by area if you need to. The
            red 選 marks the editor’s picks.
          </p>
        </section>
      </Container>

      <Container>
        <div className="border-b border-border py-6">
          <div className="grid grid-cols-1 gap-5">
            <label className="flex flex-col gap-2">
              <span className="label-xs text-muted-foreground/70">Search</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by place, intent, mood, or note…"
                className="h-9 rounded-sm border border-border bg-background px-3 text-sm font-sans text-foreground outline-none transition-colors focus:border-foreground/40"
              />
            </label>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setSelectedIntent(ALL_INTENT)}
                className="shrink-0"
                aria-pressed={selectedIntent === ALL_INTENT}
              >
                <Tag
                  variant={selectedIntent === ALL_INTENT ? "category" : "outline"}
                  size="md"
                  className="cursor-pointer transition-colors hover:border-foreground/40"
                >
                  All
                </Tag>
              </button>
              {PLACE_INTENT_GROUPS.map((intent) => {
                const isActive = selectedIntent === intent.id;
                return (
                  <button
                    key={intent.id}
                    onClick={() => setSelectedIntent(intent.id)}
                    className="shrink-0"
                    aria-pressed={isActive}
                  >
                    <Tag
                      variant={isActive ? "category" : "outline"}
                      size="md"
                      className="cursor-pointer transition-colors hover:border-foreground/40"
                    >
                      {intent.label}
                    </Tag>
                  </button>
                );
              })}
            </div>

            <details className="group rounded-sm border border-border px-4 py-3">
              <summary className="cursor-pointer list-none font-sans text-xs uppercase tracking-[0.08em] text-muted-foreground/75">
                Advanced filters (category / neighborhood / tags)
              </summary>
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-[1fr_1fr_1fr_auto] md:items-end">
                <FilterSelect
                  label="Category"
                  value={selectedCategory}
                  options={[...CATEGORY_OPTIONS].map((value) => ({
                    value,
                    label: value,
                  }))}
                  onChange={setSelectedCategory}
                />

                <FilterSelect
                  label="Neighborhood"
                  value={selectedNeighborhood}
                  options={neighborhoodOptions}
                  onChange={setSelectedNeighborhood}
                />

                <FilterSelect
                  label="Tag"
                  value={selectedTag}
                  options={tagOptions.map((value) => ({ value, label: value }))}
                  onChange={setSelectedTag}
                />

                <button
                  onClick={resetFilters}
                  className="h-9 rounded-sm border border-border px-3 text-xs font-sans uppercase tracking-[0.08em] transition-colors hover:border-foreground/40 md:self-end"
                >
                  Clear all
                </button>
              </div>
            </details>
          </div>

          <div className="flex items-center justify-between pt-5">
            <p className="font-sans text-xs text-muted-foreground">
              Showing{" "}
              <span className="font-medium text-foreground">
                {filteredPlaces.length}
              </span>{" "}
              of <span className="font-medium text-foreground">{visiblePlaces.length}</span>{" "}
              places
            </p>
          </div>
        </div>
      </Container>

      <Container className="py-10 pb-24">
        {filteredPlaces.length > 0 ? (
          <ol className="grid grid-cols-1 gap-x-16 lg:grid-cols-2">
            {filteredPlaces.map((place) => (
              <PlaceRow key={place.slug} {...place} />
            ))}
          </ol>
        ) : (
          <EmptyState onReset={resetFilters} />
        )}

        <p className="mt-14 border-t border-border pt-6 text-center font-sans text-xs text-muted-foreground">
          More places are added as the guide grows. Hours change — check before you go.
        </p>
      </Container>
    </>
  );
}

# Kyoto by JJ

> 京都のコーヒー・本・古いお店・腰を下ろせる場所など、静かな楽しみを紹介する街ガイドサイト（個人プロジェクト）。

A personal field guide to Kyoto’s quieter rooms — old coffee houses, independent bookshops, craft workshops, neighborhood counters, and half-day walks.  
Built with a printed-guide aesthetic using Next.js 16 App Router, TypeScript, static-first rendering, and OpenStreetMap route sketches.

---

## Highlights

- **Seasonal home-page issues (`src/data/issue.ts`)**: Published as winter, spring, summer, and autumn issues (`冬号` / `春号` / `夏号` / `秋号`). Daily revalidation switches the cover plates, shortlist, featured walk, neighborhoods, and stories on the Kyoto calendar without redeploying, ensuring no photograph repeats on the page.
- **59 verified directory entries (`src/data/real-places.ts`)**: Searchable in English and Japanese (`/places`) with URL-synced query, intent chips, neighborhood/category/tag filters, and gallery/list views. Closed or unverified source venues remain accessible at their slugs as `noindex` archive reference notes so old bookmarks never lead to dead pins.
- **16 neighborhoods with half-day walks & sketch maps (`src/lib/field-guide.ts`, `src/components/guide/RouteMap.tsx`)**: Each neighborhood page (`/neighborhoods/[slug]`) combines local directory picks with an ordered half-day walk, interactive swap/extension choices (`?via=...`), and an OpenStreetMap river-and-street sketch map (`/map` permanently redirects here).
- **My walk planner (`/plan`, `src/components/guide/Planner.tsx`)**: Browser-local bookmarks with reordering, a live custom `<RouteMap>`, conflict-safe shareable walk URLs (`/plan?stops=slug1,slug2,...`), and multi-leg Google Maps walking directions.
- **Strict image provenance (`/photo-credits`, `docs/photo-audit.md`)**: Every public entry uses either a locally stored, license-verified photograph (with blur placeholders and dated historical captions where applicable) or an individually labeled editorial vector illustration (`AI illustration · not a photograph`).
- **SEO & share cards**: Per-route canonical metadata (`src/lib/page-metadata.ts`), build-time 1200×630 Open Graph cards (`src/lib/social-card.tsx`) with Japanese font subsetting, and Schema.org JSON-LD (`WebSite`, `BreadcrumbList`, `TouristAttraction` with `GeoCoordinates`, `Article`, `TouristDestination`).

---

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack)
- **Language**: TypeScript 5
- **UI**: React 19, Lucide icons
- **Styling**: Custom editorial CSS (`src/app/atlas.css`, `src/app/guide-sources.css`) + Tailwind CSS v4
- **Fonts**: `next/font/google` (`Cormorant Garamond` + `Inter`, plus `Shippori Mincho` in Satori OG cards)

---

## Project Structure

```text
kyoto-guide/
├── .github/workflows/ci.yml       # Lint, typecheck, visual/photo audits, Next build
├── docs/photo-audit.md            # Generated ledger of cleared photos & field-shoot priorities
├── public/
│   ├── images/
│   │   ├── field-notes/           # Original editorial photography by JJ
│   │   ├── verified-venues/       # License-cleared HD venue photographs
│   │   └── venue-illustrations/   # Labeled editorial SVG illustrations
│   ├── apple-icon.png             # 180×180 opaque paper masthead seal
│   ├── icon.png                   # 512×512 transparent masthead seal
│   └── favicon.ico                # Multi-frame seal favicon
├── scripts/
│   ├── audit-venue-coverage.cjs   # Verifies 100% visual coverage & React disclosure markup
│   ├── audit-venue-photos.cjs     # Verifies HD photo dimensions, licenses & writes docs/photo-audit.md
│   ├── map-base.mjs               # Fetches & simplifies Kyoto rivers/streets from Overpass (OSM)
│   └── photo-placeholders.mjs     # Generates tiny WebP blur placeholders for local photos
├── src/
│   ├── app/
│   │   ├── layout.tsx             # Root layout, fonts, global metadata & WebSite JSON-LD
│   │   ├── page.tsx               # Seasonal issue cover, search bar, shortlist, walk & stories
│   │   ├── atlas.css              # Core paper-soot-persimmon design system
│   │   ├── places/                # Searchable directory + [slug] detail & opengraph-image
│   │   ├── neighborhoods/         # 16 neighborhoods with walks, sketch maps & opengraph-image
│   │   ├── features/              # 7 thematic stories & opengraph-image
│   │   ├── plan/                  # My walk planner (?stops= sharing, live map, Google Maps legs)
│   │   ├── about/                 # Editorial method & usage notes
│   │   ├── photo-credits/         # Full photographer, license & illustration reference colophon
│   │   ├── og-image.png/route.tsx # Default build-time Open Graph card
│   │   ├── sitemap.ts             # Dynamic sitemap.xml (enabled only on verified production origin)
│   │   └── robots.ts              # Dynamic robots.txt
│   ├── components/
│   │   ├── guide/                 # Cover, Entries, Guide, Itinerary, Planner, RouteMap
│   │   ├── layout/                # Header, Footer, Masthead
│   │   ├── media/                 # VenuePhoto, VenueVisual
│   │   ├── Analytics.tsx          # Vercel Web Analytics + optional env-driven Plausible / GA4
│   │   └── StructuredData.tsx     # JSON-LD script renderer
│   ├── data/
│   │   ├── issue.ts               # Seasonal home-page issues (winter / spring / summer / autumn)
│   │   ├── real-places.ts         # Canonical venue records (public + archive entries)
│   │   ├── real-neighborhoods.ts  # 16 Kyoto neighborhoods
│   │   ├── real-features.ts       # 7 long-form thematic essays
│   │   ├── venue-photos.json      # Cleared photography manifest & licenses
│   │   ├── venue-illustrations/   # Grouped editorial SVG manifests
│   │   └── map/                   # Simplified OSM Kyoto street/water base + 59 venue coordinates
│   └── lib/                       # Field-guide selectors, route formatters, JSON-LD, social cards
└── DESIGN.md                      # Kyoto by JJ visual & typographic specification
```

---

## Local Development & Verification

### Install & run dev server

```bash
npm install
npm run dev
```

### Quality & content audits

```bash
npm run lint                       # ESLint
npm run typecheck                  # TypeScript strict check
npm run audit:visuals              # Verifies all public/reference visuals & SSR disclosure markup
npm run audit:photos               # Verifies HD photo dimensions & Creative Commons provenance
node scripts/audit-venue-photos.cjs --write   # Refreshes docs/photo-audit.md
```

### Data & asset utilities

```bash
npm run photos:placeholders        # Regenerates src/data/photo-placeholders.json after adding photos
npm run map:base                   # Rebuilds src/data/map/kyoto-base.json from OpenStreetMap Overpass
```

### Production build & local preview

```bash
npm run build
npm run start -- --hostname 127.0.0.1 --port 3113
```

---

## Deployment (Vercel)

Set `NEXT_PUBLIC_SITE_URL` in the **Production** environment to your verified `https://` origin (scheme and domain only). Until `NEXT_PUBLIC_SITE_URL` is set on a production deployment, `siteIndexable` (`src/lib/site.ts`) keeps `robots` set to `noindex` and omits public `sitemap.xml` entries so preview builds are never indexed prematurely.

Optional analytics and Search Console verification variables are documented in `.env.example`.

---

## License

Personal project by JJ. All rights reserved for original editorial text, design, and JJ’s photography; third-party venue photographs remain under their respective Creative Commons licenses as credited on `/photo-credits` and in `src/data/venue-photos.json`.

# Design System: Kyoto by JJ

## 1. Visual Theme & Editorial Posture

**Kyoto by JJ** (`京都案内`) is designed as a printed city field guide and pocket atlas (`src/app/atlas.css`, `src/app/guide-sources.css`, `src/lib/social-card.tsx`) — never a SaaS marketing brochure or a travel aggregator grid.

The visual language rests on three physical materials: **warm rag paper (`#faf8f1`), pine-soot ink (`#172e2a` / `#143a34`), and vermilion-persimmon seal ink (`#a93b23`)**. Pages breathe through wide editorial margins (`--gutter`), hairline rules (`#d6d7cb`), monospace folios (`01`, `02`), and high-contrast serif display headings (`Cormorant Garamond`) paired with crisp functional UI copy (`Inter`) and Mincho Japanese labels.

### Core Principles
- **Honest visual provenance**: Every image on the site declares what it is. Cleared photographs credit their photographer, license, and capture year when dated; pre-renovation shopfronts (`outdated` set in `src/lib/field-guide.ts`) stay on the venue's own page with an explicit historical caption and are never promoted to neighborhood or story covers. Where no cleared photograph exists yet, an individually labeled editorial vector illustration (`.ai-mark`: `"AI illustration"`) depicts a detail from the text and links to `/photo-credits`. Missing visuals never fall back to stock photography or unverified scrapes.
- **No duplicate photographs on a spread**: On the seasonal home page (`src/app/page.tsx`) and the neighborhoods index (`src/lib/field-guide.ts`), each photograph is claimed once in reading order so no two cards on the same page repeat an image.
- **Paper over glass**: Depth comes from border rules (`1px solid var(--border)`), solid dark-forest ink bands (`.walk-band`, `.ink-block`), and subtle warm paper shifts (`#faf8f1` → `#efece0`), avoiding drop shadows, glassmorphism, or rounded pill cards.

---

## 2. Color Palette & Tokens

Defined in `src/app/atlas.css` (`:root`) and mirrored in `src/lib/social-card.tsx` and `src/components/guide/route-map.css`:

| Token / Role | Hex | Usage |
| :--- | :--- | :--- |
| `--background` (Paper) | `#faf8f1` | Primary page canvas, sticky header, map marker cutouts |
| `--card` (Bright Paper) | `#fffefa` | Elevated surface token |
| `--muted` / `--accent` | `#eeeae0` / `#eeede2` | Image loading frames, desk callouts, selected route choices |
| Empty / Notice Wash | `#efece0` / `#efeee4` | Empty states, shared-walk preview banner, site footer |
| `--foreground` (Soot Ink) | `#172e2a` | Primary body copy, headings, rules, map compass |
| `--primary` (Deep Forest) | `#143a34` | Primary buttons, full-width `.walk-band`, `.ink-block` planner aside |
| `--light` (Warm Ivory) | `#fcf8ef` | Text and buttons placed over `--primary` or dark cover plates |
| `--muted-foreground` | `#58645e` | Captions, intros, hours, bylines, secondary metadata |
| `--red` (Persimmon Seal) | `#a93b23` | Masthead seal, eyebrows, folios, active states, focus rings, route lines |
| `--border` (Warm Rule) | `#d6d7cb` | Hairline section dividers, card rules, map frames |
| Warning Callout | `#8b321d` on `#f5e6d9` | `.venue-warning` left-bordered archival/closure notices |
| Map Paper & Water | `#f4f0e4` / `#c9d5cc` | `<RouteMap>` SVG ground and Kamo/canal waterways |

---

## 3. Typography

Loaded via `next/font/google` in `src/app/layout.tsx` (and subsetted on demand via Google Fonts in `src/lib/social-card.tsx` for build-time Open Graph cards):

| Role | Family | Weight & Style | Size / Rhythm | Notes |
| :--- | :--- | :--- | :--- | :--- |
| Display (`h1`–`h3`, `.brand`) | `Cormorant Garamond` | `500` (italic `400` in cover `em`) | `h1`: `clamp(56px, 6.7vw, 106px)`, `line-height: 1.01`, `letter-spacing: -0.042em` | Uses `titleFit()` (`.fit-long`, `.fit-longer`) so long single words like `WIFE&HUSBAND` scale down rather than breaking mid-word |
| Standfirst | `Cormorant Garamond` | `500` | `clamp(25px, 2.2vw, 36px)`, `line-height: 1.23`, `-0.02em` | Opening deck on place and story pages |
| Essay Body (`.essay`) | `Georgia, serif` | `400` | `clamp(19px, 1.6vw, 23px)`, `line-height: 1.75`, `max-width: 660px` | 4.2em persimmon drop cap on first paragraph |
| UI & Directory Copy | `Inter` | `400` body, `550` controls | `15px` base (`14px` `.caption`, `12px` `.byline` / `.hours`) | Clean zero letter-spacing for dense practical notes |
| Japanese Labels (`.jp`, `.tag`) | `Hiragino Mincho ProN`, `Yu Mincho`, serif (`Shippori Mincho` on OG cards) | `400`–`500` | `15px` (`18px` on place headers), `letter-spacing: 0.15em`–`0.24em` | Vertical `writing-mode: vertical-rl` on neighborhood cover tags and photo-less share cards |
| Eyebrows & Folios (`.eyebrow`, `.index`) | `SFMono-Regular`, `Consolas`, monospace | `500`, `uppercase` | `11px`, `letter-spacing: 0.095em`, `color: var(--red)` | `.seal` prepends a `0.66em` persimmon dot |

---

## 4. Layout, Components & Interactive Surfaces

### Grid & Spacing
- **Container (`.wrap`)**: `width: min(1320px, 100% - 2 * var(--gutter))` where `--gutter` scales smoothly from `18px` on phones to `96px` on wide screens.
- **Chapter Rhythm (`--chapter`)**: `clamp(54px, 6.5vw, 100px)` vertical separation between major editorial sections.
- **Two-Column Spreads (`.spread`, `.itinerary`, `.note-sheet`, `.planner`)**: Asymmetric two-column desktop grids that collapse cleanly to a single column at `<= 900px`. On mobile place pages, `.place-head` reorders via CSS grid areas (`"title" "photo" "visit"`) so the visual sits right below the headline while keeping essential hours and map actions within immediate reach.

### Signature Components
1. **Seasonal Issue Cover (`src/components/guide/Cover.tsx` & `src/data/issue.ts`)**: Full-bleed photographic plate with manual folio stepper (`01 / 04`), photographer/year attribution, and daily ISR revalidation so issues switch automatically on Kyoto calendar dates (`冬号`, `春号`, `夏号`, `秋号`).
2. **Directory Entries (`src/components/guide/Entries.tsx`)**: 3-column `.gallery` (`aspect-ratio: 1.43`) paired with a compact `.as-row` list view and live URL-synced search/intent filters (`src/app/places/PlacesClientPage.tsx`).
3. **Half-Day Walk & Printed Sketch Map (`src/components/guide/Itinerary.tsx` & `RouteMap.tsx`)**: OpenStreetMap rivers, canals, and Kyoto grid streets projected in metres around the stops, ink-roughened subtly via SVG displacement, with collision-avoiding labels (vertical Mincho for north–south streets, horizontal for east–west) and pure-CSS `data-branch` reactivity when toggling route swaps or optional extensions.
4. **My Walk Planner (`src/components/guide/Planner.tsx`)**: `localStorage`-backed bookmark store (`useSyncExternalStore`) with live client-projected `<RouteMap>`, multi-leg Google Maps handoff (respecting mobile 3-waypoint limits), conflict-safe `?stops=` share links, and one-click reset.
5. **Social Share Cards (`src/lib/social-card.tsx`)**: 1200×630 Satori cards pairing the masthead seal, Cormorant + Shippori typography, and either a credited right-bleed photograph or a vertical Japanese title column.

---

## 5. Do's and Don'ts

### Do
- Keep buttons crisp (`border-radius: 2px` for primary actions; `99px` reserved only for header `.walk-link` badge and filter `.chips`).
- Run `npm run audit:visuals` and `npm run audit:photos` whenever changing venues, illustrations, or photo manifests.
- Maintain `:focus-visible` (`2px solid var(--red)`, `4px` offset) and `prefers-reduced-motion: reduce` support across all interactive controls.
- Disclose capture years on older photographs and keep closed/unverified shops as `noindex` archive references rather than deleting historical URLs.

### Don't
- Don't introduce external unverified `heroImage` URLs into rendered components or Open Graph cards.
- Don't place AI illustrations on Open Graph share cards (`socialCard` intentionally uses only cleared photographs or vertical Japanese typography).
- Don't mention `hidden`-tier venues in public Story essays or Neighborhood introductions unless they appear in the directory cards below.

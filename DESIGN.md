# Kyoto by JJ — Design System: 喫茶ノート (Kissa Notebook)

## 1. Idea

The site reads like the first issue of a small Kyoto zine you'd find on the
counter of a kissaten: warm paper, sumi ink, one red seal. Typography does the
work photographs would do elsewhere, so the guide holds up even where there is
no image. Every page should feel edited by one person, not generated from a
database.

**Three signatures — use them, don't dilute them:**

1. **Tategaki (縦書き).** Japanese names set vertically in Shippori Mincho:
   the cover line, neighborhood names, the "first stop" shop name.
2. **Numbering.** Contents rows are `01–08`, areas are `N.01–N.15`, the issue's
   opening shop is `NO.001`. Numbers are set in Cormorant, in bengara red.
3. **The hanko.** A small bengara square with 選 (in the wordmark) or JJ (signing
   the editor's note). Never more than one per screen.

## 2. Color

| Token | Value | Role |
|---|---|---|
| `--background` (paper) | `#F2ECE1` | Page ground — 生成り, unbleached paper |
| `--card` | `#F6F1E8` | Slightly lifted surface, used sparingly |
| `--secondary` / `--muted` | `#EAE2D3` | One shade down, for quiet bands |
| `--foreground` (ink) | `#1D1B18` | Text, rules, filled buttons, the dark editor's-note band |
| `--muted-foreground` | `#675E53` | Secondary text (4.9:1 on paper) |
| `--bengara` | `#9A3B2A` | **The only accent**: numbers, kickers, active nav, links on hover, the hanko |
| `--border` | ink at 20% | Hairlines |
| Light red on ink | `#E3A898` | Kickers on the dark band only |

Rules: no gradients, no shadows, no second accent color. Red is for marking,
never for large fills (the hanko is the exception).

## 3. Type

| Role | Family | Notes |
|---|---|---|
| Latin display | Cormorant Garamond 400/500, italic 400 | `font-serif`. Headlines, numbers, pull quotes (italic) |
| Japanese display | Shippori Mincho B1 500/700/800 | `font-mincho`. Tategaki, 目次 / 街 section marks, shop names |
| Body & UI | Zen Kaku Gothic New 400/500/700 | `font-sans`. Its Latin sits naturally beside Japanese |

- `font-serif` falls through to Shippori for Japanese characters, so a mixed
  title like `六曜社 地下店` gets mincho automatically.
- Cormorant loads via `next/font`. The two Japanese families load from Google
  Fonts with a `<link>` in `layout.tsx` so browsers fetch only the glyph ranges
  in use; don't move them to `next/font` (it downloads every CJK chunk at build).
- Section marks pair a big mincho kanji (目次, 街) with a Cormorant italic
  sentence on the same baseline.
- Kickers: 12px, uppercase, `letter-spacing: 0.16em`, bengara, Japanese first:
  `特集 01 — STORY`, `編集後記 — EDITOR'S NOTE`.
- Body copy: 16–17px, `line-height: 1.8`. Japanese text needs the extra leading.

## 4. Lines, shape, space

- **Hairlines, not boxes.** Lists are rows separated by a 1px ink-20% top rule.
  A single 1px solid ink frame marks something special (the first stop, the
  story's room list). The header and footer use a 3px double rule, like a
  masthead.
- **Corners:** 2px (`--radius`). `rounded-*` utilities are mapped to it in
  `globals.css`; `rounded-full` is for true circles only.
- **Buttons:** `.btn-ink` (filled ink rectangle) and `.btn-line` (outlined).
  Most calls to action are text links with a 6px-offset underline (`.link-ink`).
  No pills.
- **Rhythm:** sections pad `clamp(56px, 7vw, 88px)` vertically; content max
  width 1280px.
- **Missing images** show hatched paper (`.img-placeholder`), not a grey box.

## 5. Components

- **Header:** issue line (`第一号 · 二〇二六年 秋` / `ISSUE 01 — AUTUMN 2026`) above
  a row with the hanko wordmark and nav. Every nav item has a kanji prefix:
  街 Neighborhoods · 特集 Stories · 索引 Index · 散歩 Walks · 後記 About.
- **Contents row (目次):** number · English label · Japanese label · hint ·
  linked place names separated by `·`.
- **Area cell (街):** vertical kanji name, `N.xx`, English name. The start area
  (Kawaramachi) gets a 2px bengara top rule and its hook line.
- **Story lead:** kicker, Cormorant title + mincho subtitle, a drop-capped lede,
  the intro as a centred italic pull quote between hairlines, and a framed,
  numbered list of the rooms in the story.
- **Editor's note band:** the one dark section on a page — ink ground, paper
  text, signed with the JJ hanko.

## 6. Voice on the page

Write to the reader, never about the system. Words like *tier*, *hero*,
*minimal*, *confidence*, *dataset* or *shelf* never appear in the UI. Counts are
fine ("6 rooms"); internal scoring is not.

## 7. Don't

- Don't reintroduce the old look: pure white, soft multi-layer shadows, 24px
  rounded cards, pill buttons.
- Don't add emoji, gradient washes, or left-border callout cards.
- Don't put the hanko or red on more than a few elements per screen.
- Don't use hotlinked shop photos as heroes. Either JJ's own photograph or the
  typographic treatment.

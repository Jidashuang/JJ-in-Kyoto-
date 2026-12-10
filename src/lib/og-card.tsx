import { ImageResponse } from "next/og";

/**
 * Shared social card for places, stories and neighborhoods, in the
 * 喫茶ノート style: paper ground, double rule, bengara number and seal.
 *
 * Satori ships no Japanese glyphs, so the card loads Cormorant Garamond (Latin)
 * and Shippori Mincho B1 (Japanese) from Google Fonts at build time, subset to
 * exactly the characters on the card via the `text=` parameter. If a font
 * can't be fetched the card still renders with the default font.
 */

export const OG_SIZE = { width: 1200, height: 630 };

const PAPER = "#f2ece1";
const INK = "#1d1b18";
const MUTED = "#675e53";
const BENGARA = "#9a3b2a";

type FontSpec = { name: string; family: string; weight: 400 | 500 | 700; style?: "normal" | "italic" };

async function loadGoogleFont(spec: FontSpec, text: string): Promise<ArrayBuffer | null> {
  const axis = spec.style === "italic" ? `ital,wght@1,${spec.weight}` : `wght@${spec.weight}`;
  const url = `https://fonts.googleapis.com/css2?family=${spec.family}:${axis}&text=${encodeURIComponent(text)}`;
  try {
    // No browser User-Agent → Google serves TrueType, which Satori can read.
    const css = await (await fetch(url, { signal: AbortSignal.timeout(8000) })).text();
    const src = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    if (!src) return null;
    const res = await fetch(src, { signal: AbortSignal.timeout(8000) });
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

const truncate = (s: string, n: number) => (s.length > n ? `${s.slice(0, n).trimEnd()}…` : s);

export async function renderOgCard({
  kicker,
  number,
  title,
  subtitle,
  quote,
}: {
  /** Small line top-left, e.g. "店 · 河原町 Kawaramachi". */
  kicker: string;
  /** Top-right mark, e.g. "NO.001" or "特集". */
  number: string;
  title: string;
  /** Second line under the title (English name, Japanese subtitle…). */
  subtitle?: string;
  /** Italic line, the essence or intro. */
  quote?: string;
}) {
  const q = quote ? `“${truncate(quote, 120)}”` : "";
  const footer = "Kyoto by JJ";
  const issue = "第一号 · 二〇二六年 秋";
  const allText = [kicker, number, title, subtitle, q, footer, issue, "選"].join(" ");

  const specs: FontSpec[] = [
    { name: "Cormorant", family: "Cormorant+Garamond", weight: 500 },
    { name: "Cormorant", family: "Cormorant+Garamond", weight: 400, style: "italic" },
    { name: "Shippori", family: "Shippori+Mincho+B1", weight: 700 },
  ];
  const loaded = await Promise.all(specs.map((s) => loadGoogleFont(s, allText)));
  const fonts = specs.flatMap((s, i) =>
    loaded[i] ? [{ name: s.name, data: loaded[i]!, weight: s.weight, style: s.style ?? "normal" }] : [],
  );

  // Latin glyphs from Cormorant, Japanese falls through to Shippori.
  const serif = "Cormorant, Shippori, serif";
  const titleSize = title.length > 22 ? 76 : title.length > 12 ? 92 : 112;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: PAPER,
          color: INK,
          padding: "56px 72px",
          fontFamily: serif,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingBottom: 18,
            borderBottom: `4px double ${INK}`,
            fontSize: 24,
            letterSpacing: "0.08em",
            color: MUTED,
          }}
        >
          <span>{kicker}</span>
          <span style={{ color: BENGARA }}>{number}</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            flexGrow: 1,
            gap: 18,
          }}
        >
          <div style={{ fontSize: titleSize, lineHeight: 1.05, fontWeight: 700, letterSpacing: "-0.01em" }}>
            {title}
          </div>
          {subtitle && <div style={{ fontSize: 40, lineHeight: 1.1, fontWeight: 500 }}>{subtitle}</div>}
          {q && (
            <div style={{ fontSize: 34, lineHeight: 1.3, fontStyle: "italic", fontWeight: 400, color: MUTED, maxWidth: 960 }}>
              {q}
            </div>
          )}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: 18,
            borderTop: `1px solid ${INK}`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 48,
                height: 48,
                backgroundColor: BENGARA,
                color: PAPER,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 28,
                fontWeight: 700,
                borderRadius: 3,
              }}
            >
              選
            </div>
            <span style={{ fontSize: 34, fontWeight: 500 }}>{footer}</span>
          </div>
          <span style={{ fontSize: 22, color: MUTED, letterSpacing: "0.08em" }}>{issue}</span>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: fonts.length > 0 ? fonts : undefined },
  );
}

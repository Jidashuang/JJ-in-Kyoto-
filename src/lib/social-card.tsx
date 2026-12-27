import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * Shared 1200×630 card for social previews, drawn in the site's own palette:
 * paper, ink and persimmon, Cormorant for Latin text, Shippori Mincho for
 * Japanese. A venue with a cleared photograph gets it on the right with its
 * credit; otherwise a short Japanese name runs down the right edge.
 *
 * Satori has no fonts of its own here, so they are fetched from Google Fonts
 * when the card is rendered (at build time), subset to the card's text. If a
 * request fails, the card still renders with the default font.
 */
export const cardSize = { width: 1200, height: 630 };

const paper = "#faf8f1";
const ink = "#172e2a";
const muted = "#58645e";
const red = "#a93b23";
const rule = "#d6d7cb";

type FontSpec = { name: string; family: string; weight: 500; style: "normal" | "italic" };
const latin: FontSpec[] = [
  { name: "Cormorant", family: "Cormorant+Garamond", weight: 500, style: "normal" },
  { name: "Cormorant", family: "Cormorant+Garamond", weight: 500, style: "italic" },
];
const japanese: FontSpec = { name: "Shippori", family: "Shippori+Mincho", weight: 500, style: "normal" };
const cjk = /[\u3000-\u30ff\u3400-\u9fff\uf900-\ufaff\uff01-\uff60]/;

const fontCache = new Map<string, Promise<ArrayBuffer | null>>();
function googleFont(spec: FontSpec, text: string) {
  const key = [spec.family, spec.style, text].join("|");
  let font = fontCache.get(key);
  if (!font) {
    font = fetchFont(spec, text);
    fontCache.set(key, font);
  }
  return font;
}
async function fetchFont(spec: FontSpec, text: string): Promise<ArrayBuffer | null> {
  const axis = spec.style === "italic" ? `ital,wght@1,${spec.weight}` : `wght@${spec.weight}`;
  const url = `https://fonts.googleapis.com/css2?family=${spec.family}:${axis}&text=${encodeURIComponent(text)}`;
  try {
    // Without a browser user agent Google Fonts answers with TrueType, which Satori reads.
    const css = await (await fetch(url, { signal: AbortSignal.timeout(8000) })).text();
    const src = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!src) return null;
    const res = await fetch(src, { signal: AbortSignal.timeout(8000) });
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

async function photoData(src?: string) {
  if (!src?.startsWith("/images/")) return null;
  try {
    const file = await readFile(join(process.cwd(), "public", src));
    return `data:${src.endsWith(".png") ? "image/png" : "image/jpeg"};base64,${file.toString("base64")}`;
  } catch {
    return null;
  }
}

/** The masthead mark, redrawn for Satori. */
function Mark({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="20" r="19" fill={red} />
      <g stroke={paper} strokeWidth="1.6" strokeLinecap="round">
        <path d="M8 14q12 2.2 24 0M8 19h24M14 15l-2 15m14-15 2 15M19 15v4m2-4v4M7 25q6-3 13 0t13 0M10 29q5-2 10 0t10 0" />
      </g>
      <circle cx="20" cy="9.3" r="2.9" fill={paper} />
    </svg>
  );
}

export async function socialCard({
  label,
  title,
  ja,
  description,
  photo,
}: {
  /** Small capitals above the title, e.g. "Café · Kawaramachi". */
  label: string;
  title: string;
  /** Japanese name. Short names run vertically when there is no photo. */
  ja?: string;
  description?: string;
  photo?: { src: string; credit: string };
}) {
  const copy = description?.trim().replace(/\s+/g, " ");
  const line = copy && copy.length > 150 ? copy.slice(0, 147).trimEnd() + "…" : copy;
  const image = await photoData(photo?.src);
  const name = ja && ja !== title ? ja : undefined;
  const glyphs = name ? [...name].filter((ch) => ch.trim()) : [];
  const vertical = !image && glyphs.length > 0 && glyphs.length <= 8 && glyphs.every((ch) => cjk.test(ch));
  const footer = "A personal city guide";
  const credit = image && photo ? "Photo: " + photo.credit : "";

  const text = ["KYOTO BY JJ", label.toUpperCase(), title, line, footer, credit].join(" ");
  const japaneseText = [...new Set((name ?? "") + "京都案内")].filter((ch) => ch.trim()).join("");
  const loaded = await Promise.all([...latin.map((spec) => googleFont(spec, text)), googleFont(japanese, japaneseText)]);
  const fonts = [...latin, japanese].flatMap((spec, i) => {
    const data = loaded[i];
    return data ? [{ name: spec.name, data, weight: spec.weight, style: spec.style }] : [];
  });

  const titleSize = title.length > 26 ? 58 : title.length > 15 ? 72 : 88;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: paper, color: ink, fontFamily: "Cormorant, Shippori" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            flex: 1,
            minWidth: 0,
            padding: "54px 62px 48px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              paddingBottom: 18,
              borderBottom: `1px solid ${rule}`,
              fontSize: 21,
              letterSpacing: 3.5,
              color: red,
            }}
          >
            <span>{label.toUpperCase()}</span>
            <span style={{ fontFamily: "Shippori", letterSpacing: 6, color: muted, flexShrink: 0, marginLeft: 24 }}>京都案内</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ fontSize: titleSize, lineHeight: 1.02, letterSpacing: -1.5 }}>{title}</div>
            {name && !vertical && <div style={{ fontFamily: "Shippori", fontSize: 30, letterSpacing: 5, color: muted }}>{name}</div>}
            {line && <div style={{ fontSize: 30, lineHeight: 1.3, fontStyle: "italic", color: muted, maxWidth: 900 }}>{line}</div>}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <Mark size={46} />
            <span style={{ fontSize: 32, letterSpacing: -0.5 }}>Kyoto by JJ</span>
            <span style={{ fontSize: 22, color: muted, marginLeft: 10, fontStyle: "italic" }}>{footer}</span>
          </div>
        </div>

        {vertical && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              width: 150,
              margin: "54px 62px 48px 0",
              borderLeft: `1px solid ${rule}`,
              fontFamily: "Shippori",
              fontSize: glyphs.length > 5 ? 54 : 66,
              lineHeight: 1.12,
            }}
          >
            {glyphs.map((ch, i) => (
              <span key={i} style={ch === "ー" || ch === "〜" ? { transform: "rotate(90deg)" } : undefined}>
                {ch}
              </span>
            ))}
          </div>
        )}

        {image && (
          <div style={{ display: "flex", position: "relative", width: 440, height: "100%" }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- Satori draws plain img elements */}
            <img src={image} width={440} height={630} alt="" style={{ objectFit: "cover" }} />
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                display: "flex",
                padding: "10px 18px",
                fontSize: 17,
                color: "#fffdf5",
                background: "rgba(21,39,34,.78)",
              }}
            >
              {credit}
            </div>
          </div>
        )}
      </div>
    ),
    { ...cardSize, fonts: fonts.length ? fonts : undefined },
  );
}

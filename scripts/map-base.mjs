// Builds src/data/map/kyoto-base.json: the rivers, canals and main streets
// drawn under each neighborhood walk's sketch map.
// Data © OpenStreetMap contributors, ODbL 1.0 (https://www.openstreetmap.org/copyright).
//
//   npm run map:base               download from Overpass and rebuild
//   npm run map:base -- osm.json   rebuild from a saved Overpass response
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const output = root + "src/data/map/kyoto-base.json";

const water = ["鴨川", "賀茂川", "高野川", "高瀬川", "白川", "琵琶湖疏水", "堀川", "鴨川運河", "明神川", "紙屋川"];
const streets = [
  "今出川通", "丸太町通", "御池通", "三条通", "四条通", "五条通", "七条通", "八条通", "九条通", "北大路通", "北山通",
  "紫明通", "河原町通", "烏丸通", "堀川通", "千本通", "東大路通", "川端通", "寺町通", "大宮通", "白川通", "西大路通",
  "塩小路通", "松原通", "鞍馬口通", "新町通", "木屋町通", "錦小路通", "蛸薬師通", "二条通", "夷川通", "竹屋町通",
  "上立売通", "寺之内通", "御薗橋通", "上賀茂本通", "船岡東通", "建勲通", "今宮通", "智恵光院通",
];
const bbox = "34.968,135.728,35.072,135.800"; // Toji to Kamigamo, Kitano to Ginkakuji
const query = `[out:json][timeout:90];
(
  way["waterway"~"^(river|canal|stream)$"]["name"~"^(${water.join("|")})$"](${bbox});
  way["highway"]["name"~"^(${streets.join("|")})$"]["highway"!~"^(footway|path|steps|cycleway|service|platform|corridor)$"](${bbox});
);
out geom;`;

// Tributaries whose OpenStreetMap line stops short of the river they join.
const joins = { 高野川: "鴨川", 白川: "鴨川" };

const lat0 = 35.01, kx = Math.cos(lat0 * Math.PI / 180) * 111320, ky = 110540;
const xy = ([lat, lng]) => [(lng - 135.76) * kx, (lat0 - lat) * ky];
const length = pts => pts.slice(1).reduce((sum, p, i) => sum + Math.hypot(...xy(p).map((v, k) => v - xy(pts[i])[k])), 0);

/** Douglas–Peucker in metres. */
function simplify(pts, tolerance) {
  if (pts.length < 3) return pts;
  const [ax, ay] = xy(pts[0]), [bx, by] = xy(pts[pts.length - 1]);
  const dx = bx - ax, dy = by - ay, span = Math.hypot(dx, dy) || 1e-9;
  let far = -1, index = 0;
  for (let i = 1; i < pts.length - 1; i++) {
    const [qx, qy] = xy(pts[i]);
    const d = Math.abs(dy * (qx - ax) - dx * (qy - ay)) / span;
    if (d > far) { far = d; index = i; }
  }
  if (far <= tolerance) return [pts[0], pts[pts.length - 1]];
  return [...simplify(pts.slice(0, index + 1), tolerance).slice(0, -1), ...simplify(pts.slice(index), tolerance)];
}

/** Join ways of one name end to end, so a street is a few long lines rather than dozens of pieces. */
function chain(lines) {
  const key = p => p[0].toFixed(6) + "," + p[1].toFixed(6);
  const rest = lines.map(line => [...line]), out = [];
  while (rest.length) {
    let cur = rest.pop(), changed = true;
    while (changed) {
      changed = false;
      for (let i = 0; i < rest.length; i++) {
        const l = rest[i];
        if (key(l[0]) === key(cur[cur.length - 1])) cur = [...cur, ...l.slice(1)];
        else if (key(l[l.length - 1]) === key(cur[0])) cur = [...l, ...cur.slice(1)];
        else if (key(l[0]) === key(cur[0])) cur = [...[...l].reverse(), ...cur.slice(1)];
        else if (key(l[l.length - 1]) === key(cur[cur.length - 1])) cur = [...cur, ...[...l].reverse().slice(1)];
        else continue;
        rest.splice(i, 1); changed = true; break;
      }
    }
    out.push(cur);
  }
  return out;
}

/** Nearest point on any of `lines` to `p`, with its distance in metres. */
function nearest(p, lines) {
  const [px, py] = xy(p);
  let best = { d: Infinity, at: p };
  for (const line of lines) for (let i = 1; i < line.length; i++) {
    const [ax, ay] = xy(line[i - 1]), [bx, by] = xy(line[i]);
    const dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1)));
    const d = Math.hypot(ax + t * dx - px, ay + t * dy - py);
    if (d < best.d) best = { d, at: [line[i - 1][0] + t * (line[i][0] - line[i - 1][0]), line[i - 1][1] + t * (line[i][1] - line[i - 1][1])] };
  }
  return best;
}

async function load() {
  if (process.argv[2]) return JSON.parse(readFileSync(process.argv[2], "utf8"));
  const res = await fetch("https://overpass-api.de/api/interpreter", {
    method: "POST", body: new URLSearchParams({ data: query }),
    headers: { "User-Agent": "kyoto-guide-map-build/0.1" }, signal: AbortSignal.timeout(120_000),
  });
  if (!res.ok) throw new Error("Overpass answered " + res.status);
  return res.json();
}

const data = await load();
const groups = new Map();
let underground = 0;
for (const way of data.elements) {
  const tags = way.tags ?? {}, pts = (way.geometry ?? []).map(g => [g.lat, g.lon]);
  if (!tags.name || pts.length < 2) continue;
  const kind = tags.waterway === "river" ? "river" : tags.waterway ? "canal" : "street";
  // A walker cannot see water in a culvert. Keep the short ones under roads so rivers stay whole.
  if (kind !== "street" && (tags.tunnel || Number(tags.layer) < 0) && length(pts) > 60) { underground++; continue; }
  const group = groups.get(tags.name) ?? { kind, lines: [] };
  group.lines.push(pts);
  groups.set(tags.name, group);
}
for (const group of groups.values()) group.lines = chain(group.lines);
for (const [name, target] of Object.entries(joins)) {
  const from = groups.get(name), to = groups.get(target);
  if (!from || !to) continue;
  const ends = from.lines.flatMap((line, i) => [{ i, first: true, hit: nearest(line[0], to.lines) }, { i, first: false, hit: nearest(line[line.length - 1], to.lines) }]);
  const end = ends.sort((a, b) => a.hit.d - b.hit.d)[0];
  if (end.hit.d > 5 && end.hit.d < 250) {
    const line = from.lines[end.i];
    if (end.first) line.unshift(end.hit.at); else line.push(end.hit.at);
  }
}

const order = { river: 0, canal: 1, street: 2 };
const features = [...groups].sort(([a, ga], [b, gb]) => order[ga.kind] - order[gb.kind] || a.localeCompare(b)).map(([name, group]) => ({
  name, kind: group.kind,
  lines: group.lines.map(line => simplify(line, group.kind === "street" ? 7 : 5).map(([lat, lng]) => [+lat.toFixed(5), +lng.toFixed(5)])).filter(line => line.length > 1),
}));
writeFileSync(output, JSON.stringify(features) + "\n");
console.log(`Wrote ${features.length} features, ${features.reduce((n, f) => n + f.lines.reduce((m, l) => m + l.length, 0), 0)} points; skipped ${underground} underground water ways.`);

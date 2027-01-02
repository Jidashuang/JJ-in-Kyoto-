import { kyotoBase } from "@/data/map/kyoto-base";
import { finishCoordinates, placeCoordinates } from "@/data/map/place-coordinates";
import type { RouteChoice, Stop } from "@/lib/guide-format";
import "./route-map.css";

/**
 * A printed-guide sketch of one walk: rivers and main streets from
 * OpenStreetMap, numbered stops joined by a dotted line in walking order.
 * Drawn on the server; the page ships only the lines inside the frame.
 */
const W = 640, H = 440, PAD = 64;
const minorStreets = new Set(["上賀茂本通", "船岡東通", "建勲通", "智恵光院通", "寺町通", "新町通", "木屋町通", "錦小路通", "蛸薬師通", "二条通", "夷川通", "竹屋町通", "上立売通", "寺之内通", "松原通", "鞍馬口通", "紫明通"]);
const wideWater = new Set(["鴨川", "高野川"]);

type Pt = { x: number; y: number };
type Box = { x0: number; y0: number; x1: number; y1: number };
const overlaps = (a: Box, b: Box) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;
const inside = (b: Box, m = 6) => b.x0 >= m && b.y0 >= m && b.x1 <= W - m && b.y1 <= H - m;
const n1 = (n: number) => Math.round(n * 10) / 10;
const path = (run: Pt[]) => "M" + run.map(p => n1(p.x) + " " + n1(p.y)).join("L");

/** Liang–Barsky: does segment a→b cross the rectangle? */
function crosses(a: Pt, b: Pt, x0: number, y0: number, x1: number, y1: number) {
  let t0 = 0, t1 = 1;
  const dx = b.x - a.x, dy = b.y - a.y;
  for (const [p, q] of [[-dx, a.x - x0], [dx, x1 - a.x], [-dy, a.y - y0], [dy, y1 - a.y]]) {
    if (p === 0) { if (q < 0) return false; continue; }
    const t = q / p;
    if (p < 0) { if (t > t1) return false; if (t > t0) t0 = t; }
    else { if (t < t0) return false; if (t < t1) t1 = t; }
  }
  return true;
}

export function RouteMap({ stops, choice, finish }: { stops: Stop[]; choice?: RouteChoice; finish?: string }) {
  // Never draw a partial route: every stop needs a position.
  if (!stops.length || stops.some(stop => !placeCoordinates[stop.slug])) return null;
  const alt = choice && placeCoordinates[choice.stop.slug] ? choice : undefined;
  const end = finish ? finishCoordinates[finish] : undefined;
  const coords = [...stops.map(s => placeCoordinates[s.slug]), ...(alt ? [placeCoordinates[alt.stop.slug]] : []), ...(end ? [end] : [])];

  // Equirectangular projection around the walk, north up. A short walk still
  // shows a few blocks around it.
  const lat0 = coords.reduce((sum, c) => sum + c.lat, 0) / coords.length;
  const lng0 = coords.reduce((sum, c) => sum + c.lng, 0) / coords.length;
  const kx = Math.cos(lat0 * Math.PI / 180) * 111320, ky = 110540;
  const metres = (lat: number, lng: number) => ({ x: (lng - lng0) * kx, y: (lat0 - lat) * ky });
  const m = coords.map(c => metres(c.lat, c.lng));
  const xs = m.map(p => p.x), ys = m.map(p => p.y);
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2;
  const scale = Math.min((W - 2 * PAD) / Math.max(Math.max(...xs) - Math.min(...xs), 700), (H - 2 * PAD) / Math.max(Math.max(...ys) - Math.min(...ys), 480));
  const project = (lat: number, lng: number): Pt => {
    const p = metres(lat, lng);
    return { x: W / 2 + (p.x - cx) * scale, y: H / 2 + (p.y - cy) * scale };
  };

  // Base lines: keep only segments that cross the frame (plus a margin).
  const layers = kyotoBase.flatMap(feature => {
    const runs: Pt[][] = [];
    for (const line of feature.lines) {
      const pts = line.map(([lat, lng]) => project(lat, lng));
      let run: Pt[] = [];
      for (let i = 1; i < pts.length; i++) {
        if (crosses(pts[i - 1], pts[i], -40, -40, W + 40, H + 40)) {
          if (!run.length) run.push(pts[i - 1]);
          run.push(pts[i]);
        } else if (run.length) { runs.push(run); run = []; }
      }
      if (run.length) runs.push(run);
    }
    return runs.length ? [{ ...feature, runs }] : [];
  });
  const water = layers.filter(l => l.kind !== "street");
  const streets = layers.filter(l => l.kind === "street");

  // Markers: the walk in order, then the optional stop and the public finish.
  const route = stops.map(s => ({ stop: s, at: project(placeCoordinates[s.slug].lat, placeCoordinates[s.slug].lng) }));
  const altAt = alt && project(placeCoordinates[alt.stop.slug].lat, placeCoordinates[alt.stop.slug].lng);
  const endAt = end && project(end.lat, end.lng);
  const altFrom = alt && (alt.kind === "swap" && route.length > 1 ? route[route.length - 2].at : route[route.length - 1].at);
  const taken: Box[] = [...route.map(r => r.at), ...(altAt ? [altAt] : []), ...(endAt ? [endAt] : [])]
    .map(p => ({ x0: p.x - 13, y0: p.y - 13, x1: p.x + 13, y1: p.y + 13 }));

  // A round scale bar of roughly 60–130 px.
  const bar = [50, 100, 200, 250, 500, 1000, 2000].find(len => len * scale >= 60) ?? 2000;
  const barPx = bar * scale;
  // Labels keep clear of the compass, the scale bar and the dotted route itself.
  const chrome: Box[] = [{ x0: W - 52, y0: 16, x1: W - 16, y1: 72 }, { x0: 14, y0: H - 40, x1: 22 + barPx + 52, y1: H - 12 }];
  const legs: [Pt, Pt][] = [
    ...route.slice(1).map((r, i): [Pt, Pt] => [route[i].at, r.at]),
    ...(altFrom && altAt ? [[altFrom, altAt] as [Pt, Pt]] : []),
    ...(endAt ? [[route[route.length - 1].at, endAt] as [Pt, Pt]] : []),
  ];
  const dots: Box[] = legs.flatMap(([a, b]) => {
    const n = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 8));
    return Array.from({ length: n + 1 }, (_, k) => {
      const x = a.x + (b.x - a.x) * k / n, y = a.y + (b.y - a.y) * k / n;
      return { x0: x - 4, y0: y - 4, x1: x + 4, y1: y + 4 };
    });
  });
  const clear = (box: Box, obstacles: Box[][]) => obstacles.every(list => !list.some(b => overlaps(b, box)));

  // Stop names beside their markers: clear of the route if possible, never over another label.
  const swapBranch = alt?.kind === "swap" && route.length > 1;
  const trunk = swapBranch ? route.slice(0, -1) : route;
  const nameLabels = [
    ...route.map((r, i) => ({
      at: r.at, text: r.stop.name, key: r.stop.slug, i,
      branch: swapBranch && i === route.length - 1 ? ("default" as const) : undefined,
    })),
    ...(alt && altAt ? [{ at: altAt, text: (alt.kind === "swap" ? "or " : "+ ") + alt.stop.name, key: alt.stop.slug, i: -1, branch: "alt" as const }] : []),
    ...(finish && endAt ? [{ at: endAt, text: finish, key: "finish", i: -2, branch: undefined }] : []),
  ].flatMap(({ at, text, key, branch }) => {
    const w = text.length * 6.3 + 4;
    const spots = [
      { x: at.x + 17, y: at.y + 4, anchor: "start" as const, box: { x0: at.x + 15, y0: at.y - 9, x1: at.x + 17 + w, y1: at.y + 8 } },
      { x: at.x - 17, y: at.y + 4, anchor: "end" as const, box: { x0: at.x - 17 - w, y0: at.y - 9, x1: at.x - 15, y1: at.y + 8 } },
      { x: at.x, y: at.y - 19, anchor: "middle" as const, box: { x0: at.x - w / 2, y0: at.y - 31, x1: at.x + w / 2, y1: at.y - 14 } },
      { x: at.x, y: at.y + 28, anchor: "middle" as const, box: { x0: at.x - w / 2, y0: at.y + 15, x1: at.x + w / 2, y1: at.y + 32 } },
    ];
    const spot = [[taken, chrome, dots], [taken, chrome], [taken]]
      .map(obstacles => spots.find(s => inside(s.box) && clear(s.box, obstacles))).find(Boolean);
    if (!spot) return [];
    taken.push(spot.box);
    return [{ key, text, branch, ...spot }];
  });

  // Street and river names: vertical for north–south lines, as on Kyoto's own
  // street signs; horizontal for east–west. Placed where they collide with
  // nothing, nearest the walk first.
  const glyph = 11;
  const lineLabels: { name: string; kind: string; x: number; y: number; vertical: boolean }[] = [];
  const order = [...water, ...streets.filter(s => !minorStreets.has(s.name)), ...streets.filter(s => minorStreets.has(s.name))];
  for (const layer of order) {
    if (lineLabels.length >= 9) break;
    const chars = [...layer.name];
    const candidates: { x: number; y: number; vertical: boolean; d: number }[] = [];
    for (const run of layer.runs) for (let i = 1; i < run.length; i++) {
      const a = run[i - 1], b = run[i];
      const len = Math.hypot(b.x - a.x, b.y - a.y), steps = Math.max(1, Math.floor(len / 24));
      const vertical = Math.abs(b.y - a.y) > Math.abs(b.x - a.x);
      for (let k = 0; k <= steps; k++) {
        const x = a.x + (b.x - a.x) * k / steps, y = a.y + (b.y - a.y) * k / steps;
        candidates.push({ x, y, vertical, d: Math.hypot(x - W / 2, y - H / 2) });
      }
    }
    candidates.sort((p, q) => p.d - q.d);
    for (const c of candidates) {
      const long = chars.length * glyph;
      const box = c.vertical
        ? { x0: c.x - 7, y0: c.y - long / 2, x1: c.x + 7, y1: c.y + long / 2 }
        : { x0: c.x - long / 2, y0: c.y - 8, x1: c.x + long / 2, y1: c.y + 6 };
      if (!inside(box, 14) || !clear(box, [taken, chrome, dots])) continue;
      taken.push({ x0: box.x0 - 6, y0: box.y0 - 6, x1: box.x1 + 6, y1: box.y1 + 6 });
      lineLabels.push({ name: layer.name, kind: layer.kind, x: c.x, y: c.y, vertical: c.vertical });
      break;
    }
  }

  const summary = route.map((r, i) => `${i + 1} ${r.stop.name}`).join(", ")
    + (alt ? `; ${alt.kind === "swap" ? "or finish at" : "optionally continue to"} ${alt.stop.name}` : "")
    + (finish ? `; then ${finish}` : "");

  return <figure className="route-map">
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={"Sketch map of the walk: " + summary}>
      <defs>
        <filter id="route-map-ink" x="-2%" y="-2%" width="104%" height="104%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="11" />
          <feDisplacementMap in="SourceGraphic" scale="2.6" />
        </filter>
      </defs>
      <rect className="paper" width={W} height={H} />
      <g filter="url(#route-map-ink)">
        {water.map(l => l.runs.map((run, i) => <path key={l.name + i} d={path(run)} className={"water" + (l.kind === "river" && wideWater.has(l.name) ? " wide" : "")}
          style={l.kind === "river" && wideWater.has(l.name) ? { strokeWidth: Math.min(26, Math.max(7, (l.name === "鴨川" ? 55 : 35) * scale)) } : undefined} />))}
        {streets.map(l => l.runs.map((run, i) => <path key={l.name + i} d={path(run)} className={"street" + (minorStreets.has(l.name) ? " minor" : "")} />))}
      </g>
      {lineLabels.map(l => <text key={l.name} className={"line-label " + (l.kind === "street" ? "street-name" : "water-name")} lang="ja" x={n1(l.x)} y={n1(l.y)} textAnchor="middle">
        {l.vertical
          ? [...l.name].map((ch, i) => <tspan key={i} x={n1(l.x)} y={n1(l.y - ([...l.name].length - 1) * glyph / 2 + i * glyph + 4)}>{ch}</tspan>)
          : <tspan y={n1(l.y + 4)}>{l.name}</tspan>}
      </text>)}
      {trunk.length > 1 && <polyline className="route" points={trunk.map(r => n1(r.at.x) + "," + n1(r.at.y)).join(" ")} />}
      {swapBranch && <line className="route" data-branch="default" x1={n1(route[route.length - 2].at.x)} y1={n1(route[route.length - 2].at.y)} x2={n1(route[route.length - 1].at.x)} y2={n1(route[route.length - 1].at.y)} />}
      {altFrom && altAt && <line className="route optional" data-branch="alt" x1={n1(altFrom.x)} y1={n1(altFrom.y)} x2={n1(altAt.x)} y2={n1(altAt.y)} />}
      {endAt && <line className="route optional" x1={n1(route[route.length - 1].at.x)} y1={n1(route[route.length - 1].at.y)} x2={n1(endAt.x)} y2={n1(endAt.y)} />}
      {endAt && <rect className="finish" x={n1(endAt.x - 5)} y={n1(endAt.y - 5)} width="10" height="10" transform={`rotate(45 ${n1(endAt.x)} ${n1(endAt.y)})`} />}
      {alt && altAt && <g className="stop optional" data-branch="alt">
        <circle cx={n1(altAt.x)} cy={n1(altAt.y)} r="11" />
        <text x={n1(altAt.x)} y={n1(altAt.y + 4)} textAnchor="middle">{alt.kind === "swap" ? route.length : route.length + 1}</text>
      </g>}
      {route.map((r, i) => <g key={r.stop.slug} className="stop" data-branch={swapBranch && i === route.length - 1 ? "default" : undefined}>
        <circle cx={n1(r.at.x)} cy={n1(r.at.y)} r="11" />
        <text x={n1(r.at.x)} y={n1(r.at.y + 4)} textAnchor="middle">{i + 1}</text>
      </g>)}
      {nameLabels.map(l => <text key={l.key} className="name-label" data-branch={l.branch} x={n1(l.x)} y={n1(l.y)} textAnchor={l.anchor}>{l.text}</text>)}
      <g className="compass" transform={`translate(${W - 34} 30)`}>
        <path d="M0 22V2M-4 8L0 2L4 8" />
        <text y="36" textAnchor="middle">N</text>
      </g>
      <g className="scale" transform={`translate(22 ${H - 24})`}>
        <path d={`M0 -4V0H${n1(barPx)}V-4`} />
        <text x={n1(barPx + 8)} y="3">{bar >= 1000 ? bar / 1000 + " km" : bar + " m"}</text>
      </g>
    </svg>
    <figcaption>Dotted lines join the stops in order, not the streets to take. Map data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a> contributors.</figcaption>
  </figure>;
}

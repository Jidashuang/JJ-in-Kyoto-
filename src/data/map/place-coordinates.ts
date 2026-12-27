// Where each walk stop sits, for the route sketches on neighborhood pages.
// From OpenStreetMap (© OpenStreetMap contributors, ODbL 1.0), checked against
// each place's street address in December 2026. "poi" means the place itself
// is mapped; "block" is the centre of the 町 in its address, usually within
// about 100 m. Good enough for a sketch, not for directions.
export type Coordinate = { lat: number; lng: number; source: "poi" | "block" };

export const placeCoordinates: Readonly<Record<string, Coordinate>> = {
  "rokuyosha-basement": { lat: 35.00821, lng: 135.76951, source: "block" },
  "kissa-soiree": { lat: 35.00413, lng: 135.77031, source: "poi" },
  "francois-kissaten": { lat: 35.00285, lng: 135.77012, source: "block" },
  "smart-coffee": { lat: 35.00945, lng: 135.7671, source: "poi" },
  "ippodo-kyoto-main-store": { lat: 35.01446, lng: 135.76736, source: "poi" },
  "rokkakudo": { lat: 35.00762, lng: 135.76038, source: "poi" },
  "nishiki-market": { lat: 35.00503, lng: 135.76471, source: "poi" },
  "d-and-department-kyoto": { lat: 35.0002, lng: 135.76267, source: "poi" },
  "nakagawa-komugiten": { lat: 35.04038, lng: 135.77072, source: "block" },
  "kotoka-kyoto": { lat: 35.03079, lng: 135.77386, source: "block" },
  "izuju": { lat: 35.00406, lng: 135.77706, source: "poi" },
  "books-and-things": { lat: 35.00709, lng: 135.77389, source: "block" },
  "kiyomizudera": { lat: 34.9948, lng: 135.785, source: "poi" },
  "ichikawaya-coffee": { lat: 34.9932, lng: 135.77417, source: "poi" },
  "sanjusangendo": { lat: 34.98799, lng: 135.77178, source: "poi" },
  "tsujiwa-kanaami": { lat: 35.01438, lng: 135.76338, source: "block" },
  "aiha": { lat: 35.00802, lng: 135.76571, source: "block" },
  "kyogoku-kaneyo": { lat: 35.0076, lng: 135.76797, source: "poi" },
  "okabashi": { lat: 35.01436, lng: 135.78481, source: "poi" },
  "soil-kyoto": { lat: 35.01236, lng: 135.77811, source: "block" },
  "kamisoe": { lat: 35.03768, lng: 135.74693, source: "poi" },
  "lifetime-kyoto": { lat: 35.04084, lng: 135.74578, source: "block" },
  "funaoka-onsen": { lat: 35.03695, lng: 135.7445, source: "poi" },
  "inoda-coffee-main-store": { lat: 35.00809, lng: 135.76319, source: "poi" },
  "shoseien": { lat: 34.99135, lng: 135.763, source: "poi" },
  "kaikado": { lat: 34.99398, lng: 135.76542, source: "poi" },
  "cafe-amazon-kyoto": { lat: 34.98994, lng: 135.76814, source: "block" },
  "seikosha": { lat: 35.01774, lng: 135.7698, source: "block" },
  "gallery-kei": { lat: 35.01554, lng: 135.76741, source: "block" },
  "bolts-hardware-store": { lat: 35.06317, lng: 135.75116, source: "block" },
  "fuyoen-kyoto": { lat: 35.02903, lng: 135.75918, source: "block" },
  "kyodo-gangu-hirata": { lat: 34.98185, lng: 135.74947, source: "block" },
  "shizuya-kyoto-station-food": { lat: 34.98448, lng: 135.75866, source: "poi" },
};

/** Public places a walk can end at, keyed by the walk's `finish` name. */
export const finishCoordinates: Readonly<Record<string, Coordinate>> = {
  "Kamigamo Shrine": { lat: 35.06034, lng: 135.75255, source: "poi" },
  "Toji temple": { lat: 34.98119, lng: 135.74771, source: "poi" },
};

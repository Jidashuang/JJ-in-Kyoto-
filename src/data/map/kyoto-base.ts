// Rivers, canals and main streets of central Kyoto, simplified for the walk
// maps from OpenStreetMap data (© OpenStreetMap contributors, ODbL 1.0,
// https://www.openstreetmap.org/copyright), fetched December 2026.
// Points are [lat, lng]. Regenerate rather than edit by hand.
import base from "./kyoto-base.json";

export type BaseFeature = { name: string; kind: "river" | "canal" | "street"; lines: number[][][] };
export const kyotoBase: readonly BaseFeature[] = base as BaseFeature[];

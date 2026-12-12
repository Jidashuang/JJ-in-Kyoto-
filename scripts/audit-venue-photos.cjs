/* eslint-disable @typescript-eslint/no-require-imports -- This local audit registers a CommonJS TypeScript loader. */
/* Maintainer utility: npm run audit:photos checks every photo and prints a source ledger. */
const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const ts = require("typescript");
const repo = path.resolve(__dirname, "..");

// The source data is TypeScript, including a few @/ imports. Only trusted
// source from this repo is loaded; this check does not fetch any venue URLs.
const resolve = Module._resolveFilename;
Module._resolveFilename = function (request, ...rest) {
  return resolve.call(this, request.startsWith("@/") ? path.join(repo, "src", request.slice(2)) : request, ...rest);
};
require.extensions[".ts"] = (mod, filename) => {
  const code = fs.readFileSync(filename, "utf8");
  mod._compile(ts.transpileModule(code, { compilerOptions: {
    module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true,
  } }).outputText, filename);
};

const { places } = require("../src/data/places.ts");
const manifest = require("../src/data/venue-photos.json");
const bySlug = new Map(places.map(place => [place.slug, place]));
const photos = Object.keys(manifest);
const details = require("../src/data/venue-photo-details.json");
const countDetails = Object.values(details).flat().length;
for (const [slug, photo] of Object.entries(manifest)) {
  if (!bySlug.has(slug)) throw Error("Unknown venue photo slug: " + slug);
  if (photo.src !== "/images/verified-venues/" + slug + ".jpg") throw Error("Unexpected photo path: " + slug);
  if (!fs.existsSync(path.join(repo, "public", photo.src))) throw Error("Missing local photo: " + slug);
  if (!photo.alt || !photo.creator || !photo.note
      || !(photo.sourceUrl.startsWith("https://commons.wikimedia.org/wiki/File:") || photo.sourceUrl.startsWith("https://www.flickr.com/photos/"))
      || !photo.licenseUrl.startsWith("https://creativecommons.org/")) {
    throw Error("Missing photo provenance: " + slug);
  }
  if (Math.max(photo.width, photo.height) < 1200 || Math.min(photo.width, photo.height) < 800) {
    throw Error("Not an HD source: " + slug);
  }
}
for (const [slug, records] of Object.entries(details)) {
  if (!manifest[slug]) throw Error("Additional photo has no primary entry: " + slug);
  for (const photo of records) {
    if (!photo.src.startsWith("/images/verified-venues/") || !fs.existsSync(path.join(repo, "public", photo.src))
        || Math.max(photo.width, photo.height) < 1200 || Math.min(photo.width, photo.height) < 800
        || !photo.creator || !photo.sourceUrl.startsWith("https://commons.wikimedia.org/wiki/File:")
        || !photo.licenseUrl.startsWith("https://creativecommons.org/")) {
      throw Error("Invalid supplemental photo: " + slug);
    }
  }
}
const visible = places.filter(place => place.displayTier !== "hidden");
const cleared = visible.filter(place => manifest[place.slug]);
const waiting = visible.filter(place => !manifest[place.slug]);
const withReference = waiting.filter(place => place.heroImage.trim());
const handoff = [
  "# Venue photo audit",
  "",
  "- " + visible.length + " public-directory entries; " + cleared.length + " have reusable high-resolution imagery in the manifest.",
  "- " + waiting.length + " need a venue-specific HD image; " + withReference.length + " have an old remote image reference that is not evidence of reuse permission.",
  "- " + photos.length + " primary photos and " + countDetails + " supplementary photos across visible and archive-only entries. Creative Commons photos are not all public domain.",
  "- Do not embed or regenerate an identifiable shop interior from an unlicensed photo; if using a future illustrated fallback, clearly label it and do not imply a photograph or current layout.",
  "- Suggested next pass: prioritize hero and standard entries; use an original photograph of the location or secure reuse terms and record the author. Older photographs and actual food shots have distinct captions.",
  "",
  "A verified lower-resolution reference for [WIFE&HUSBAND](https://www.flickr.com/photos/188326905@N04/49893189387) is CC BY 2.0 (Goat Tree Designs); the original is 1024×824. The larger Flickr derivatives are upscaled and excluded from this HD collection.",
  "",
  "## Cleared photography in the public directory",
  "",
  ...cleared.map(place => {
    const p=manifest[place.slug];
    return "- " + place.title + " (" + place.slug + ") — [" + p.creator + "](" + p.sourceUrl + "), [" + p.license + "](" + p.licenseUrl + "), " + p.width + "×" + p.height + ". " + p.note;
  }),
  "",
  "## Public directory: still needs a cleared photo",
  "",
  ...waiting.map(place => "- " + place.title + " (" + place.slug + ") — " + place.displayTier + "; " + (place.heroImage.trim() ? "legacy image reference, rights unverified" : "no existing image reference")),
  "",
].join("\n");
if (process.argv.includes("--write")) fs.writeFileSync(path.join(repo, "docs", "photo-audit.md"), handoff);
else process.stdout.write(handoff);

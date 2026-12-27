// Writes tiny blurred previews for the local photographs, shown while the full
// image loads. Run `npm run photos:placeholders` after adding or replacing a
// photo under public/images; entries for removed files are dropped.
import { readdir, writeFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = fileURLToPath(new URL("..", import.meta.url));
const dirs = ["public/images/verified-venues", "public/images/field-notes"];
const out = join(root, "src/data/photo-placeholders.json");

const result = {};
for (const dir of dirs) {
  for (const name of (await readdir(join(root, dir))).sort()) {
    if (!/\.(jpe?g|png|webp)$/i.test(name)) continue;
    const file = join(root, dir, name);
    const buffer = await sharp(file).rotate().resize(10, 10, { fit: "inside" }).webp({ quality: 50 }).toBuffer();
    result["/" + relative(join(root, "public"), file)] = "data:image/webp;base64," + buffer.toString("base64");
  }
}
await writeFile(out, JSON.stringify(result, null, 2) + "\n");
console.log(`Wrote ${Object.keys(result).length} placeholders to ${relative(root, out)}`);

// Pre-sizes every photo in src/assets/img into public/img/<name>-<width>.webp.
// Wix hosting has no on-demand image resizing (/_image), so the sizes are plain files.
import sharp from "sharp";
import { readdir, mkdir, writeFile, stat } from "node:fs/promises";
import path from "node:path";

const SRC = "src/assets/img";
const OUT = "public/img";
const WIDTHS = [480, 960, 1600, 2400];
await mkdir(OUT, { recursive: true });
const manifest = {};
for (const file of (await readdir(SRC)).filter((f) => /\.(jpe?g|png)$/i.test(f)).sort()) {
  const name = file.replace(/\.[^.]+$/, "");
  const meta = await sharp(path.join(SRC, file)).metadata();
  const widths = WIDTHS.filter((w) => w < meta.width);
  widths.push(Math.min(meta.width, 2400));
  const uniq = [...new Set(widths)];
  for (const w of uniq) {
    const out = path.join(OUT, `${name}-${w}.webp`);
    try { await stat(out); continue; } catch {}
    await sharp(path.join(SRC, file)).resize({ width: w }).webp({ quality: 78 }).toFile(out);
  }
  manifest[name] = { w: meta.width, h: meta.height, widths: uniq };
}
await writeFile("src/data/images.json", JSON.stringify(manifest, null, 1));
console.log(`sized ${Object.keys(manifest).length} photos`);

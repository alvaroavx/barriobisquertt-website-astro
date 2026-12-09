// Optimize the generated site only. The migration sources and public URLs stay intact.
import { readdir, readFile, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = new URL('../dist/', import.meta.url);
let saved = 0;
let processed = 0;
let reduced = 0;

for (const entry of await readdir(root, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || !/\.(png|jpe?g)$/i.test(entry.name)) continue;
  const file = path.join(entry.parentPath, entry.name);
  const original = await readFile(file);
  const pipeline = sharp(original).autoOrient().resize({
    width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true,
  });
  const encoded = /\.png$/i.test(entry.name)
    ? await pipeline.png({ palette: true, quality: 90, effort: 3 }).toBuffer()
    : await pipeline.jpeg({ quality: 82, mozjpeg: true }).toBuffer();
  processed++;
  if (encoded.length >= original.length) continue;
  await writeFile(file + '.tmp', encoded);
  await rename(file + '.tmp', file);
  saved += original.length - encoded.length;
  reduced++;
}
console.log(`Imágenes revisadas: ${processed}. Reducidas: ${reduced}. Bytes ahorrados: ${saved}.`);

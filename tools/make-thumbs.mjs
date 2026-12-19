// 一覧用サムネイル(public/thumbs/*.webp)を作り直す: node tools/make-thumbs.mjs
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const skip = new Set(['favicon.ico', 'apple-icon.png', 'og-image.jpg', 'og-image-plain.jpg']);
await fs.mkdir('public/thumbs', { recursive: true });
for (const f of await fs.readdir('public')) {
  if (skip.has(f) || !/\.(jpe?g|png|webp)$/i.test(f)) continue;
  const out = path.join('public/thumbs', f.replace(/\.[^.]+$/, '') + '.webp');
  await sharp(path.join('public', f)).rotate().resize(1200, 1200, { fit: 'inside' }).webp({ quality: 80 }).toFile(out);
  console.log(out);
}

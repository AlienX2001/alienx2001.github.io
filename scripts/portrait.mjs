import { stat } from 'node:fs/promises';
import sharp from 'sharp';

const source = process.argv[2];
if (!source || !(await stat(source)).size) {
  throw new Error('Supply a nonempty photo. Usage: pnpm portrait <image>');
}

// Re-encode just the still image, without motion video, EXIF, GPS or XMP data.
const file = 'public/arpit-nandi.webp';
await sharp(source).autoOrient().resize({
  width: 960, height: 1200, fit: 'inside', withoutEnlargement: true,
}).webp({ quality: 89 }).toFile(file);
const { width, height, exif, xmp, iptc } = await sharp(file).metadata();
if (exif || xmp || iptc) throw new Error('Unexpected image metadata');
console.log(`Saved ${file} (${width} × ${height})`);

// Makes public/brand/twm-logo-centered.png: the official logo trimmed to its content box and re-centered on a
// white square with even padding (the source PNG has asymmetric whitespace). Source is untouched. Run: node scripts/build-centered-logo.mjs
import sharp from 'sharp';
import path from 'path';
import { fileURLToPath } from 'url';
const brand = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public', 'brand');
const src = path.join(brand, 'twm-logo-x4.png');
const { data, info } = await sharp(src).flatten({ background: '#fff' }).trim({ background: '#fff', threshold: 28 }).toBuffer({ resolveWithObject: true });
const side = Math.round(Math.max(info.width, info.height) * 1.28);
const left = Math.floor((side - info.width) / 2), top = Math.floor((side - info.height) / 2);
await sharp({ create: { width: side, height: side, channels: 3, background: '#fff' } })
  .composite([{ input: data, left, top }]).resize(512, 512).png().toFile(path.join(brand, 'twm-logo-centered.png'));
console.log('content', info.width, 'x', info.height, '-> square', side);

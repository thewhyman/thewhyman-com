// Branded "Direction B Ink" cards for places that have no photo: pinned LinkedIn posts, hub/OG cards, talk cards,
// YouTube playlist cards. Also vendors the 7 verified book covers. Run: node scripts/build-resource-cards.mjs
// (Generated PNGs are committed; this is not part of prebuild.)
import sharp from 'sharp';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const loadTs = require('./lib/load-ts.cjs');
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUB = path.join(ROOT, 'public');
const logo = fs.readFileSync(PUB + '/brand/twm-logo-centered.png').toString('base64');
const FONT = 'Helvetica Neue, Helvetica, Arial, sans-serif';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function wrap(text, max) {
  const words = String(text).split(/\s+/); const lines = []; let cur = '';
  for (const w of words) { if ((cur + ' ' + w).trim().length > max && cur) { lines.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); }
  if (cur) lines.push(cur); return lines;
}
const tspans = (lines, x, y, lh) => lines.map((l, i) => `<text x="${x}" y="${y + i * lh}">${esc(l)}</text>`).join('');
const defs = `<defs><radialGradient id="g" cx="20%" cy="0%" r="120%"><stop offset="0" stop-color="#12343a"/><stop offset=".55" stop-color="#0C262A"/><stop offset="1" stop-color="#091d20"/></radialGradient></defs>`;
const ring = (tx, ty, sc) => `<g transform="translate(${tx},${ty}) scale(${sc})" opacity=".9"><circle cx="200" cy="200" r="170" fill="none" stroke="#3AA7AB" stroke-width="9"/><path d="M150 150c0-30 22-52 52-52 31 0 52 21 52 47 0 22-13 33-27 45-12 10-21 19-21 38" fill="none" stroke="#3AA7AB" stroke-width="26" stroke-linecap="round"/><circle cx="206" cy="292" r="15" fill="#3AA7AB"/></g>`;
const brandFooter = (w, h, urlText) => `<line x1="60" y1="${h - 130}" x2="${w - 60}" y2="${h - 130}" stroke="#3AA7AB" stroke-opacity=".5"/>
<rect x="60" y="${h - 110}" width="84" height="84" rx="14" fill="#fff"/><image x="65" y="${h - 105}" width="74" height="74" href="data:image/png;base64,${logo}"/>
<text x="162" y="${h - 58}" font-family="${FONT}" font-weight="700" font-size="27" fill="#68CFD2">The Why Man</text>
<text x="${w - 60}" y="${h - 68}" text-anchor="end" font-family="${FONT}" font-weight="800" font-size="22" letter-spacing="4" fill="#fff">ANAND VALLAMSETLA</text>
<text x="${w - 60}" y="${h - 36}" text-anchor="end" font-family="${FONT}" font-weight="700" font-size="22" fill="#3AA7AB">${esc(urlText)}</text>`;

async function save(svg, file, w, h) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  await sharp(Buffer.from(svg)).resize(w, h).png({ compressionLevel: 9 }).toFile(file);
  console.log('wrote', path.relative(ROOT, file));
}

// 1. Hub / site OG cards (1200x630)
function hubCard(l1, l2, sub, url) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">${defs}<rect width="1200" height="630" fill="url(#g)"/>${ring(760, -150, 1.05)}
<g font-family="${FONT}" font-weight="800" fill="#fff" font-size="76"><text x="70" y="270">${esc(l1)}</text></g>
<g font-family="${FONT}" font-weight="800" fill="#68CFD2" font-size="${l2.length > 20 ? 52 : 76}"><text x="70" y="360">${esc(l2)}</text></g>
<rect x="70" y="395" width="60" height="4" fill="#3AA7AB"/>
<text x="70" y="440" font-family="${FONT}" font-weight="700" font-size="19" letter-spacing="2" fill="#9fc4c6">${esc(sub)}</text>${brandFooter(1200, 630, url)}</svg>`;
}
const only = process.argv[2]; // optional: explore | pinned (writes ONLY that card set and exits; default writes everything)
if (!only || only === 'explore') await save(hubCard('Explore', 'Writing & Talks and Guides', 'THE WHY MAN · ARTICLES · TALKS · AI GUIDE · CRYPTO GUIDE', 'thewhyman.com'), PUB + '/resources/og.png', 1200, 630);
if (!only) await save(hubCard('Talks', 'Keynotes and sessions', 'AGENTIC SYSTEMS · APPLIED AI · THE FUTURE OF WORK', 'thewhyman.com/talks'), PUB + '/talks/og.png', 1200, 630);
if (!only) await save(hubCard('Anand Vallamsetla', 'The Why Man', 'AI ARCHITECT · ENGINEERING LEADER · EXPONENTIAL OS', 'thewhyman.com'), PUB + '/og.png', 1200, 630);

// 2. Pinned LinkedIn posts (replaces 3 expired, 403-ing licdn URLs). 1280x720
const linkedin = JSON.parse(fs.readFileSync(ROOT + '/data/linkedin_public.json', 'utf8'));
const pinKind = ['LINKEDIN ARTICLE', 'LINKEDIN POST', 'LINKEDIN POST'];
for (let i = 0; (!only || only === 'pinned') && i < linkedin.featured_posts.length; i++) {
  const p = linkedin.featured_posts[i];
  const lines = wrap(p.title, 26).slice(0, 4);
  const size = lines.length > 3 ? 56 : 64;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720">${defs}<rect width="1280" height="720" fill="url(#g)"/>${ring(860, -170, 1.1)}
<text x="70" y="110" font-family="${FONT}" font-weight="800" font-size="24" letter-spacing="6" fill="#68CFD2">${pinKind[i] || 'LINKEDIN'}</text>
<g font-family="${FONT}" font-weight="800" font-size="${size}" fill="#fff">${tspans(lines, 70, 210, size + 14)}</g>
<rect x="70" y="${210 + lines.length * (size + 14) - 30}" width="60" height="4" fill="#3AA7AB"/>
<text x="70" y="${210 + lines.length * (size + 14) + 20}" font-family="${FONT}" font-weight="700" font-size="24" letter-spacing="3" fill="#9fc4c6">${esc(String(p.date).toUpperCase())}</text>${brandFooter(1280, 720, 'thewhyman.com/articles')}</svg>`;
  await save(svg, `${PUB}/resources/pinned-${i + 1}.png`, 1280, 720);
}

if (only) process.exit(0);

// 3. Playlist cards (640x360): WHY / HOW / WHAT + AI
const playlistCard = (big, small, color) => `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360">${defs}<rect width="640" height="360" fill="url(#g)"/>${ring(380, -90, .6)}
<text x="36" y="70" font-family="${FONT}" font-weight="800" font-size="16" letter-spacing="5" fill="#9fc4c6">YOUTUBE PLAYLIST</text>
<text x="36" y="190" font-family="${FONT}" font-weight="800" font-size="${big.length > 6 ? 56 : 110}" fill="${color}">${esc(big)}</text>
<rect x="36" y="214" width="48" height="4" fill="#3AA7AB"/>
<g font-family="${FONT}" font-weight="700" font-size="24" fill="#fff">${tspans(wrap(small, 30).slice(0, 2), 36, 258, 32)}</g>
<g transform="translate(540,276)"><circle r="34" fill="#fff" fill-opacity=".1" stroke="#68CFD2" stroke-width="2"/><path d="M-9 -15 L18 0 L-9 15z" fill="#68CFD2"/></g>
<text x="36" y="334" font-family="${FONT}" font-weight="700" font-size="17" fill="#3AA7AB">The Why Man · @thewhyman007</text></svg>`;
await save(playlistCard('WHY?', 'Blockchain: Crypto Why?', '#68CFD2'), PUB + '/crypto/playlist-why.png', 640, 360);
await save(playlistCard('HOW?', 'Blockchain: Crypto How?', '#68CFD2'), PUB + '/crypto/playlist-how.png', 640, 360);
await save(playlistCard('WHAT?', 'Blockchain: Crypto What?', '#68CFD2'), PUB + '/crypto/playlist-what.png', 640, 360);
await save(playlistCard('AI', 'Artificial Intelligence: Must Watch', '#68CFD2'), PUB + '/ai/playlist-ai.png', 640, 360);

// 4. Talk cards (1280x720) from src/data/talks.ts
const talks = loadTs(ROOT + '/src/data/talks.ts').talks;
for (const t of talks) {
  const lines = wrap(t.title, 24).slice(0, 3);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720">${defs}<rect width="1280" height="720" fill="url(#g)"/>${ring(860, -170, 1.1)}
<text x="70" y="110" font-family="${FONT}" font-weight="800" font-size="22" letter-spacing="5" fill="#68CFD2">${esc(wrap(t.event.toUpperCase(), 44)[0])}</text>
<g font-family="${FONT}" font-weight="800" font-size="68" fill="#fff">${tspans(lines, 70, 220, 82)}</g>
<rect x="70" y="${220 + lines.length * 82 - 40}" width="60" height="4" fill="#3AA7AB"/>
<text x="70" y="${220 + lines.length * 82 + 10}" font-family="${FONT}" font-weight="700" font-size="24" letter-spacing="3" fill="#9fc4c6">${esc(t.date.toUpperCase())}</text>${brandFooter(1280, 720, 'thewhyman.com/talks/' + t.slug)}</svg>`;
  await save(svg, `${PUB}/talks/${t.slug}.png`, 1280, 720);
}

// 5. Book covers: only editions whose cover was visually verified to be the right book (Open Library ids).
const covers = {
  '21-lessons-for-the-21st-century': '10108277', 'solve-for-happy': '8812960', 'the-singularity-is-nearer': '14861631',
  'who-moved-my-cheese': '15362797', 'the-present': '242525', 'the-almanack-of-naval-ravikant': '10449931', 'start-with-why': '6395237',
};
if (process.argv.includes('--covers')) {
  for (const [slug, id] of Object.entries(covers)) {
    const r = await fetch(`https://covers.openlibrary.org/b/id/${id}-L.jpg?default=false`);
    if (!r.ok) { console.error('cover FAIL', slug, r.status); continue; }
    await sharp(Buffer.from(await r.arrayBuffer())).resize({ width: 360, withoutEnlargement: true }).jpeg({ quality: 82, mozjpeg: true }).toFile(`${PUB}/ai/covers/${slug}.jpg`);
    console.log('cover', slug);
  }
}

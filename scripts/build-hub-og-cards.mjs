// One-off generator for /ai/og.png and /crypto/og.png (Direction B Ink). Run: node scripts/build-hub-og-cards.mjs

import sharp from 'sharp';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'..','public');
const logo=fs.readFileSync(root+'/brand/twm-logo-centered.png').toString('base64');
const card=(l1,l2,sub,slug)=>`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<defs><radialGradient id="g" cx="20%" cy="0%" r="120%"><stop offset="0" stop-color="#12343a"/><stop offset=".55" stop-color="#0C262A"/><stop offset="1" stop-color="#091d20"/></radialGradient></defs>
<rect width="1200" height="630" fill="url(#g)"/>
<g transform="translate(760,-150) scale(1.05)"><circle cx="200" cy="200" r="170" fill="none" stroke="#3AA7AB" stroke-width="9"/><path d="M150 150c0-30 22-52 52-52 31 0 52 21 52 47 0 22-13 33-27 45-12 10-21 19-21 38" fill="none" stroke="#3AA7AB" stroke-width="26" stroke-linecap="round"/><circle cx="206" cy="292" r="15" fill="#3AA7AB"/></g>
<text x="70" y="270" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-weight="800" font-size="76" fill="#fff">${l1}</text>
<text x="70" y="360" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-weight="800" font-size="${l2.length>20?52:76}" fill="#68CFD2">${l2}</text>
<rect x="70" y="395" width="60" height="4" fill="#3AA7AB"/>
<text x="70" y="440" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-weight="700" font-size="19" letter-spacing="2" fill="#9fc4c6">${sub}</text>
<line x1="70" y1="500" x2="1130" y2="500" stroke="#3AA7AB" stroke-opacity=".5"/>
<rect x="70" y="515" width="90" height="90" rx="16" fill="#fff"/><image x="76" y="521" width="78" height="78" href="data:image/png;base64,${logo}"/>
<text x="180" y="568" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-weight="700" font-size="28" fill="#68CFD2">The Why Man</text>
<text x="1130" y="548" text-anchor="end" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-weight="800" font-size="24" letter-spacing="4" fill="#fff">ANAND VALLAMSETLA</text>
<text x="1130" y="582" text-anchor="end" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-weight="700" font-size="24" fill="#3AA7AB">thewhyman.com/${slug}</text>
</svg>`;
const only=process.argv[2]; // optional: ai | crypto | articles (default: all)
const cards={
  ai:['Artificial Intelligence','Guide','SHARED WITH 1,500+ FORTUNE 500 EXECUTIVES AT UC BERKELEY EXECUTIVE EDUCATION'],
  crypto:['Crypto Guide','Start with WHY, then HOW, then WHAT','THE WHY MAN · THEWHYMAN.COM/CRYPTO'],
  'open-source':['Open Source','Co-Dialectic, free on GitHub','AGPL-3.0 · WORKS WITH CLAUDE, CHATGPT AND GEMINI'],
  products:['Products','ExponentialOS &amp; open source','CO-DIALECTIC · XHUMANOS · XTEAMOS · XOS.NAME'],
  articles:['Articles','Essays &amp; featured posts','THE WHY MAN · THEWHYMAN.COM/ARTICLES'],
};
for(const [slug,args] of Object.entries(cards)){
  if(only&&only!==slug)continue;
  fs.mkdirSync(`${root}/${slug}`,{recursive:true});
  await sharp(Buffer.from(card(...args,slug))).png().toFile(`${root}/${slug}/og.png`);
}

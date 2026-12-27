/**
 * Source: thewhy.li/crypto (a Substack post body). Titles are the original anchor text, verbatim;
 * the links are thewhyman.blog/p/ reading links from the original, in the original order (the "Tools and Discounts" post was dropped 2026-12-27: tools lists go stale).
 * Intro copy is the original text. The original "30 day free trial" button pointed at
 * thewhyman.com/subscribe?coupon=..., which 404s now that thewhyman.com is this site, so it is not carried over.
 */
import { YT_CHANNEL } from '@/data/channels';

export { YT_CHANNEL };
export type CryptoLink = { title: string; url: string };
export type CryptoStep = {
  key: 'WHY' | 'HOW' | 'WHAT' | 'YOUTUBE' | 'AMA';
  step: number;
  heading: string;
  copy?: string;
  links: CryptoLink[];
  playlist?: CryptoLink & { image?: string }; // verified YouTube playlist for this step (in addition to the original links)
};

const B = 'https://www.thewhyman.blog/p/';

export const CRYPTO_INTRO = {
  order: 'Always start with WHY posts, then move on to HOW, and then to WHAT.',
  numbered: 'Each of these categories are numbered.',
  closing: 'Enjoy!',
};

export const CRYPTO_STEPS: CryptoStep[] = [
  {
    key: 'WHY', playlist: { title: 'Blockchain: Crypto Why?', url: 'https://www.youtube.com/playlist?list=PLlZOlowYsk_Ld6F4tVZKXBWpY8l2qXfDG', image: '/crypto/playlist-why.png' }, step: 1, heading: 'WHY?',
    copy: 'These posts give you a good idea of why you should invest in crypto space. If you are not yet convinced, it will help you break your mental barrier.',
    links: [
      { title: "Crypto WHY: #1 - Once in a Generation Wealth Creation Opportunity, Don't Miss Out!", url: `${B}caseforcrypto` },
      { title: 'Crypto WHY: #2 - Additional Material', url: `${B}cryptomaterial` },
    ],
  },
  {
    key: 'HOW', playlist: { title: 'Blockchain: Crypto How?', url: 'https://www.youtube.com/playlist?list=PLlZOlowYsk_I0P8Gk-Z6Zx9oKjK_OSKz8', image: '/crypto/playlist-how.png' }, step: 2, heading: 'HOW?',
    copy: 'These posts introduce you to the strategies and give you an overview of the market dynamics that are specific to crypto. And some introduce you to the general investing principles and ideas.',
    links: [
      { title: 'Crypto HOW: #1 - General Investing Principles and Strategies', url: `${B}investing` },
      { title: 'Crypto HOW: #2 - Crypto Macro Market Cycles', url: `${B}cryptomacro` },
      { title: 'Crypto HOW: #3 - Portfolio Modeling and Testing', url: `${B}cryptoportfolio` },
      { title: 'Crypto HOW: #4 - Crypto Market Dynamics', url: `${B}cryptomarketdynamics` },
    ],
  },
  {
    key: 'WHAT', playlist: { title: 'Blockchain: Crypto What?', url: 'https://www.youtube.com/playlist?list=PLlZOlowYsk_JDnL7gSr6Xgii-D713Uvzx', image: '/crypto/playlist-what.png' }, step: 3, heading: 'WHAT?',
    copy: 'These posts give you the tools necessary for you to be successful in the crypto space. Also, cover the coins/tokens that are important to take a look or invest. I will be posting about at least 1 coin/token a week.',
    links: [
      { title: 'Crypto WHAT: - #2 - Model Portfolio', url: `${B}cryptomodelportfolio` },
      { title: 'Crypto WHAT: #3 - Note to DOGE Buyers', url: `${B}doge` },
      { title: 'Crypto WHAT: #4 - Top 101 Tokens By Purpose', url: `${B}cryptotokens` },
    ],
  },
  { key: 'YOUTUBE', step: 4, heading: 'Youtube Channel & Playlists', links: [{ title: 'Crypto: Youtube Channel & Playlists', url: `${B}cryptoyoutube` }] },
  { key: 'AMA', step: 5, heading: 'Ask Me Anything', links: [{ title: 'Crypto: Ask Me Anything (AMA)', url: `${B}cryptoama` }] },
];

/** Closing CTA label. It opens the shared Follow dialog (Substack form first), so there is one subscribe path site-wide. */
export const CRYPTO_SUBSCRIBE = { label: 'Subscribe to the newsletter' };

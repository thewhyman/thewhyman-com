import { AI_CATEGORIES } from '@/data/aiResources';
import { CRYPTO_STEPS } from '@/data/cryptoPath';
import { talks } from '@/data/talks';

/** Bump when any hub card PNG changes. Cloudflare serves the og.png cards with max-age=14400, so a same-URL swap (e.g. "Artificial Intelligence Resources" to "Artificial Intelligence Guide") stays stale in browsers for hours; a new query string forces a refetch. */
export const HUB_IMAGE_VERSION = '20261227b';
const v = (path: string) => `${path}?v=${HUB_IMAGE_VERSION}`;

export type HubKey = 'ai' | 'crypto' | 'talks' | 'articles' | 'resources';

const aiCount = AI_CATEGORIES.reduce((n, c) => n + c.items.length, 0);
const cryptoPosts = CRYPTO_STEPS.reduce((n, s) => n + s.links.length, 0);

/** The content hubs: produced content (Articles, Talks) vs curated Guides (AI, Crypto, never combined). Cross-links, the sub-nav, related rails and the homepage Talks & Guides section all read this. */
export const HUBS: Record<HubKey, { key: HubKey; label: string; href: string; blurb: string; image: string; imageAlt: string }> = {
  ai: { key: 'ai', label: 'AI Guide', href: '/ai', blurb: `${aiCount} curated books, courses, videos and talks, shared with UC Berkeley Executive Education cohorts.`, image: v('/ai/og.png'), imageAlt: 'Artificial Intelligence Guide' },
  crypto: { key: 'crypto', label: 'Crypto Guide', href: '/crypto', blurb: `Crypto Reading Order: ${cryptoPosts} posts, start with WHY, then HOW, then WHAT.`, image: v('/crypto/og.png'), imageAlt: 'Crypto Guide' },
  talks: { key: 'talks', label: 'Talks', href: '/talks', blurb: `${talks.length} keynotes and sessions on agentic systems, applied AI and the future of work.`, image: v('/talks/og.png'), imageAlt: 'Talks by The Why Man' },
  articles: { key: 'articles', label: 'Articles', href: '/articles', blurb: 'My own articles and featured posts on agentic harnesses, evaluation architecture and applied AI.', image: v('/articles/og.png'), imageAlt: 'Articles by The Why Man' },
  resources: { key: 'resources', label: 'Explore', href: '/resources', blurb: 'Writing & Talks, plus the AI and Crypto Guides, in one place.', image: v('/resources/og.png'), imageAlt: 'Explore The Why Man' },
};

export const HUB_ORDER: HubKey[] = ['ai', 'crypto', 'talks', 'articles', 'resources'];

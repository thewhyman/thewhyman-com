import { AI_CATEGORIES } from '@/data/aiResources';
import { CRYPTO_STEPS } from '@/data/cryptoPath';
import { talks } from '@/data/talks';

export type HubKey = 'ai' | 'crypto' | 'talks' | 'resources';

const aiCount = AI_CATEGORIES.reduce((n, c) => n + c.items.length, 0);
const cryptoPosts = CRYPTO_STEPS.reduce((n, s) => n + s.links.length, 0);

/** The four content hubs. Cross-links, the sub-nav, related rails and the homepage Resources section all read this. */
export const HUBS: Record<HubKey, { key: HubKey; label: string; href: string; blurb: string; image: string; imageAlt: string }> = {
  ai: { key: 'ai', label: 'AI Resources', href: '/ai', blurb: `${aiCount} curated books, courses, videos and talks, shared with UC Berkeley Executive Education cohorts.`, image: '/ai/og.png', imageAlt: 'Artificial Intelligence Resources' },
  crypto: { key: 'crypto', label: 'Crypto Resources', href: '/crypto', blurb: `Crypto Reading Order: ${cryptoPosts} posts, start with WHY, then HOW, then WHAT.`, image: '/crypto/og.png', imageAlt: 'Crypto Reading Order' },
  talks: { key: 'talks', label: 'Talks', href: '/talks', blurb: `${talks.length} keynotes and sessions on agentic systems, applied AI and the future of work.`, image: '/talks/og.png', imageAlt: 'Talks by The Why Man' },
  resources: { key: 'resources', label: 'All Resources', href: '/resources', blurb: 'Writing, open source and the pinned posts, all in one place.', image: '/resources/og.png', imageAlt: 'Resources from The Why Man' },
};

export const HUB_ORDER: HubKey[] = ['ai', 'crypto', 'talks', 'resources'];

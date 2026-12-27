import type { Metadata } from 'next';
import InkHero from '@/components/hubs/InkHero';
import AiHub from '@/components/hubs/AiHub';
import { AI_CATEGORIES, AI_HERO } from '@/data/aiResources';
import FollowButton from '@/components/FollowButton';
import { SITE_URL } from '@/lib/structuredData';

const TITLE = 'Artificial Intelligence Resources | The Why Man';
const DESC = 'Curated AI learning resources — books, courses, videos, TED talks and more — shared with 1,500+ Fortune 500 executives at UC Berkeley Executive Education.';
const OG = `${SITE_URL}/ai/og.png`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE_URL}/ai` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE_URL}/ai`, siteName: 'The Why Man', type: 'website', images: [{ url: OG, width: 1200, height: 630, alt: 'Artificial Intelligence Resources — The Why Man' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC, images: [OG] },
};

export default function AiPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 pb-24 pt-32 sm:px-8">
      <InkHero lineOne="Artificial Intelligence" lineTwo="Resources" sub={AI_HERO.sub} tagline={AI_HERO.tagline} />
      <div className="mt-10">
        <AiHub categories={AI_CATEGORIES} />
      </div>
      <FollowButton className="mt-16" />
    </main>
  );
}

import type { Metadata } from 'next';
import InkHero from '@/components/hubs/InkHero';
import AiHub from '@/components/hubs/AiHub';
import { AI_CATEGORIES, AI_HERO } from '@/data/aiResources';
import FollowButton from '@/components/FollowButton';
import { pageMetadata } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import { pageSchema } from '@/lib/structuredData';
import ResourceSubNav from '@/components/hubs/ResourceSubNav';
import RelatedRail from '@/components/hubs/RelatedRail';
import InlineSubscribe from '@/components/InlineSubscribe';

const TITLE = 'Artificial Intelligence Resources | The Why Man';
const DESC = 'Curated AI learning resources — books, courses, videos, TED talks and more — shared with 1,500+ Fortune 500 executives at UC Berkeley Executive Education.';

const PAGE = { title: TITLE, description: DESC, path: '/ai' };
export const metadata: Metadata = pageMetadata({ ...PAGE, image: '/ai/og.png', imageAlt: 'Artificial Intelligence Resources — The Why Man' });

export default function AiPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 pb-24 pt-32 sm:px-8">
      <JsonLd data={pageSchema({ ...PAGE, type: 'CollectionPage' })} />
      <InkHero lineOne="Artificial Intelligence" lineTwo="Resources" sub={AI_HERO.sub} tagline={AI_HERO.tagline} />
      <ResourceSubNav current="ai" className="mt-6" />
      <div className="mt-8">
        <AiHub categories={AI_CATEGORIES} midSlot={<InlineSubscribe className="my-0" />} />
      </div>
      <RelatedRail current="ai" className="mt-16" />
      <FollowButton className="mt-12" />
    </main>
  );
}

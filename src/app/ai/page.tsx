import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import AiHub from '@/components/hubs/AiHub';
import { AI_CATEGORIES, AI_HERO } from '@/data/aiResources';
import { pageMetadata } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import { pageSchema } from '@/lib/structuredData';
import ResourceSubNav from '@/components/hubs/ResourceSubNav';
import RelatedRail from '@/components/hubs/RelatedRail';
import InlineSubscribe from '@/components/InlineSubscribe';

const TITLE = 'Artificial Intelligence Guide | The Why Man';
const DESC = 'Curated AI learning materials — books, courses, videos, TED talks and more — shared with 1,500+ Fortune 500 executives at UC Berkeley Executive Education.';

const PAGE = { title: TITLE, description: DESC, path: '/ai' };
export const metadata: Metadata = pageMetadata({ ...PAGE, image: '/ai/og.png', imageAlt: 'Artificial Intelligence Guide — The Why Man' });

export default function AiPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 pb-20 pt-28 sm:px-8">
      <JsonLd data={pageSchema({ ...PAGE, type: 'CollectionPage' })} />
      <PageHeader
        eyebrow="The Why Man · Guides"
        title="Artificial Intelligence Guide"
        sub={<>{AI_HERO.sub}. <span className="text-zinc-400">{AI_HERO.tagline}</span></>}
      />
      <ResourceSubNav current="ai" className="mb-8" />
      <div>
        <AiHub categories={AI_CATEGORIES} midSlot={<InlineSubscribe key="mid-subscribe" className="my-0" />} />
      </div>
      <RelatedRail current="ai" className="mt-14" />
    </main>
  );
}

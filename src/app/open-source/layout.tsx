import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';
import { pageSchema } from '@/lib/structuredData';

const PAGE = {
  title: 'Open Source | The Why Man',
  description: 'Co-Dialectic: a free, open-source prompt and context optimizer (AGPL-3.0) that works with Claude, ChatGPT and Gemini. Source on GitHub.',
  path: '/open-source',
  image: '/open-source/og.png',
  imageAlt: 'Open Source: Co-Dialectic by The Why Man',
};

export const metadata = pageMetadata(PAGE);

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={pageSchema({ ...PAGE, type: 'WebPage' })} />
      {children}
    </>
  );
}

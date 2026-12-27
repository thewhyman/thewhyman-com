import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';
import { pageSchema } from '@/lib/structuredData';

const PAGE = {
  title: 'Lead: Selected Work | The Why Man',
  description: 'Berkeley Haas EMBA. UC Berkeley Faculty, 1,500+ Fortune 500 executives taught AI systems. Leading 50+ engineers at scale. $40B Google portfolio.',
  path: '/lead-details',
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

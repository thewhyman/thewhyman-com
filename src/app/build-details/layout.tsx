import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';
import { pageSchema } from '@/lib/structuredData';

const PAGE = {
  title: 'Build: Selected Work | The Why Man',
  description: 'Architecting reliability-first AI systems and evaluation-driven agent platforms. ex-Google engineering leader.',
  path: '/build-details',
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

import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';
import { pageSchema } from '@/lib/structuredData';

const PAGE = {
  title: 'Invent: Selected Work | The Why Man',
  description: 'Founder, ExponentialOS. Patent filed (exponential OS architecture). 10x Hackathon Champion. Compressing a 6-month cycle to 30 seconds.',
  path: '/invent-details',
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

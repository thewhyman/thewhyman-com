import type { Metadata } from 'next';
import canonical from '../../../data/canonical.json';
import JsonLd from '@/components/JsonLd';
import { faqPageSchema, pageSchema } from '@/lib/structuredData';
import MeetPageContent from './MeetPageContent';
import FaqSection from '@/components/FaqSection';
import { pageMetadata } from '@/lib/seo';

const PAGE = {
  title: `Meet | ${canonical.basics.name}`,
  description: canonical.basics.summary,
  path: '/meet',
};
export const metadata: Metadata = pageMetadata(PAGE);

export default function MeetPage() {
  return (
    <>
      <JsonLd data={pageSchema(PAGE)} />
      <JsonLd data={faqPageSchema} />
      <MeetPageContent>
        <FaqSection sectionId="recruiter-faq" className="relative z-10 scroll-mt-24 px-2 md:px-8 mt-20" />
      </MeetPageContent>
    </>
  );
}

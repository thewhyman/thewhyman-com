import JsonLd from '../components/JsonLd';
import { profilePageSchema } from '../lib/structuredData';
import HomePageContent from './HomePageContent';
import { pageMetadata } from '../lib/seo';

export const metadata = pageMetadata({
  title: 'Anand Vallamsetla | The Why Man',
  description: "Senior Engineering Leader and Applied AI Architect. ex-Google, UC Berkeley Faculty. I don't just build AI products — I build the systems that build them.",
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={profilePageSchema} />
      <HomePageContent />
    </>
  );
}

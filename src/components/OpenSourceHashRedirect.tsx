'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

/** Old backlinks to /resources#open-source land on /open-source (Open Source moved under Products). */
export default function OpenSourceHashRedirect() {
  const router = useRouter();
  useEffect(() => {
    if (window.location.hash === '#open-source') router.replace('/open-source');
  }, [router]);
  return null;
}

'use client';

import { useRouter } from 'next/navigation';
import PersonalizationFlow from '@/components/PersonalizationFlow';

export default function PersonalizePage() {
  const router = useRouter();

  return (
    <main
      className="min-h-screen font-sans"
      style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)' }}
    >
      <PersonalizationFlow
        open
        format="digital"
        onClose={() => router.push('/cards')}
        onComplete={() => router.push('/review')}
      />
    </main>
  );
}

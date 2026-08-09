'use client';

import dynamic from 'next/dynamic';

const SkyView = dynamic(() => import('@/components/SkyView/SkyView'), {
  ssr: false,
});

export default function LookingAtSkyPage() {
  return (
    <main className="min-h-screen bg-black">
      <SkyView />
    </main>
  );
}

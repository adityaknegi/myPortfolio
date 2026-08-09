'use client';

import dynamic from 'next/dynamic';

const Exploration = dynamic(() => import('@/components/Exploration/Exploration'), {
  ssr: false,
});

export default function ExplorationPage() {
  return (
    <main className="min-h-screen bg-black">
      <Exploration />
    </main>
  );
}

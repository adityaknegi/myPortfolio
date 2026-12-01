'use client';

import React from 'react';
import ArenaSurvivalGame from '@/components/ArenaSurvivalGame/ArenaSurvivalGame';
import BackHome from '@/components/common/BackHome';

export default function SurvivalArenaPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-black">
      <BackHome label="/survival-arena" />
      <ArenaSurvivalGame />
    </main>
  );
}

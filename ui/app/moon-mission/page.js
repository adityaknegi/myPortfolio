'use client';

import React from 'react';
import MoonMissionGame from '@/components/MoonMissionGame/MoonMissionGame';
import BackHome from '@/components/common/BackHome';

export default function MoonMissionPage() {
  return (
    <main className="min-h-screen bg-gray-900">
      <BackHome label="/moon-mission" />
      <MoonMissionGame />
    </main>
  );
}

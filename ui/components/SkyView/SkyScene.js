'use client';

import React from 'react';
import StarsDome from './StarsDome';
import Moon from './Moon';
import CameraRig from './CameraRig';
import ShootingStars from './ShootingStars';

export default function SkyScene({ active, recenterSignal }) {
  return (
    <>
      <color attach="background" args={['#02030a']} />
      <fog attach="fog" args={['#02030a', 120, 400]} />
      <ambientLight intensity={0.08} />

      <StarsDome />
      <Moon />
      <ShootingStars active={active} />
      <CameraRig active={active} recenterSignal={recenterSignal} />
    </>
  );
}

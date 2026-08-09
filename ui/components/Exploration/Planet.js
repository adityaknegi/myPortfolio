'use client';

import React, { useMemo } from 'react';
import * as THREE from 'three';

export default function Planet({ radius = 6, centerY = 0 }) {
  const position = useMemo(() => [0, centerY, 0], [centerY]);

  return (
    <group position={position}>
      <mesh>
        <sphereGeometry args={[radius, 64, 64]} />
        <meshStandardMaterial color="#3d4657" roughness={1} metalness={0} />
      </mesh>
      <mesh scale={1.035}>
        <sphereGeometry args={[radius, 64, 64]} />
        <meshBasicMaterial color="#818cf8" transparent opacity={0.09} side={THREE.BackSide} />
      </mesh>
    </group>
  );
}

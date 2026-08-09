'use client';

import React from 'react';
import * as THREE from 'three';

export default function Moon({ position = [26, 80, -124], radius = 9 }) {
  return (
    <group position={position}>
      <mesh>
        <sphereGeometry args={[radius, 48, 48]} />
        <meshBasicMaterial color="#f4ecd8" />
      </mesh>
      <mesh scale={1.3}>
        <sphereGeometry args={[radius, 32, 32]} />
        <meshBasicMaterial color="#f0d9a8" transparent opacity={0.16} side={THREE.BackSide} />
      </mesh>
      <mesh scale={1.9}>
        <sphereGeometry args={[radius, 32, 32]} />
        <meshBasicMaterial color="#e8c98f" transparent opacity={0.07} side={THREE.BackSide} />
      </mesh>
      <mesh scale={2.8}>
        <sphereGeometry args={[radius, 32, 32]} />
        <meshBasicMaterial color="#d9b980" transparent opacity={0.03} side={THREE.BackSide} />
      </mesh>
    </group>
  );
}

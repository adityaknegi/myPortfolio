'use client';

import React from 'react';
import { PerspectiveCamera, OrbitControls } from '@react-three/drei';
import Planet from './Planet';
import Starfield from './Starfield';

const PLANET_RADIUS = 6;
const EYE_HEIGHT = 1.8;
const CAMERA_HEIGHT = PLANET_RADIUS + EYE_HEIGHT;

export default function Scene({ speedRef }) {
  return (
    <>
      <color attach="background" args={['#020308']} />
      <fog attach="fog" args={['#020308', 40, 260]} />

      <PerspectiveCamera
        makeDefault
        position={[0, CAMERA_HEIGHT, 0.001]}
        fov={75}
        near={0.1}
        far={4000}
      />

      <ambientLight intensity={0.15} />
      <directionalLight position={[40, 25, -20]} intensity={1.1} color="#cfd8ff" />
      <pointLight
        position={[0, CAMERA_HEIGHT + 2, -6]}
        intensity={0.4}
        color="#818cf8"
        distance={20}
      />

      <Planet radius={PLANET_RADIUS} centerY={CAMERA_HEIGHT - EYE_HEIGHT - PLANET_RADIUS} />
      <Starfield speedRef={speedRef} origin={[0, CAMERA_HEIGHT, 0]} />

      <OrbitControls
        target={[0, CAMERA_HEIGHT - 1, -10]}
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        rotateSpeed={0.4}
        minPolarAngle={Math.PI * 0.28}
        maxPolarAngle={Math.PI * 0.72}
      />
    </>
  );
}

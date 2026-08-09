'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const COUNT = 5000;
const MIN_RADIUS = 4;
const MAX_RADIUS = 220;

const vertexShader = `
  attribute float aPhase;
  attribute float aSize;
  uniform float uTime;
  varying float vTwinkle;

  void main() {
    vTwinkle = 0.5 + 0.5 * sin(uTime * 1.6 + aPhase);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    float dist = max(-mvPosition.z, 0.001);
    gl_PointSize = clamp(aSize * (260.0 / dist), 1.0, 70.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const fragmentShader = `
  varying float vTwinkle;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    float alpha = smoothstep(0.5, 0.0, d) * vTwinkle;
    vec3 color = vec3(0.85, 0.9, 1.0);
    gl_FragColor = vec4(color, alpha);
  }
`;

export default function Starfield({ speedRef, origin = [0, 0, 0] }) {
  const materialRef = useRef();
  const [ox, oy, oz] = origin;

  const { geometry, directions, radii } = useMemo(() => {
    const positions = new Float32Array(COUNT * 3);
    const directions = new Float32Array(COUNT * 3);
    const radii = new Float32Array(COUNT);
    const phases = new Float32Array(COUNT);
    const sizes = new Float32Array(COUNT);
    const dir = new THREE.Vector3();

    for (let i = 0; i < COUNT; i++) {
      dir.set(
        THREE.MathUtils.randFloatSpread(2),
        THREE.MathUtils.randFloatSpread(2),
        THREE.MathUtils.randFloatSpread(2)
      );
      if (dir.lengthSq() < 0.0001) dir.set(0, 0, 1);
      dir.normalize();

      const radius = THREE.MathUtils.randFloat(MIN_RADIUS, MAX_RADIUS);

      directions[i * 3] = dir.x;
      directions[i * 3 + 1] = dir.y;
      directions[i * 3 + 2] = dir.z;
      radii[i] = radius;

      positions[i * 3] = dir.x * radius + ox;
      positions[i * 3 + 1] = dir.y * radius + oy;
      positions[i * 3 + 2] = dir.z * radius + oz;

      phases[i] = Math.random() * Math.PI * 2;
      sizes[i] = THREE.MathUtils.randFloat(0.6, 1.8);
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));

    return { geometry, directions, radii };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useFrame((state, delta) => {
    const speed = speedRef.current;
    const positionAttr = geometry.attributes.position;

    for (let i = 0; i < COUNT; i++) {
      let r = radii[i] - speed * delta * 6;
      if (r < MIN_RADIUS) {
        r = MAX_RADIUS * THREE.MathUtils.randFloat(0.85, 1);
      }
      radii[i] = r;

      positionAttr.array[i * 3] = directions[i * 3] * r + ox;
      positionAttr.array[i * 3 + 1] = directions[i * 3 + 1] * r + oy;
      positionAttr.array[i * 3 + 2] = directions[i * 3 + 2] * r + oz;
    }
    positionAttr.needsUpdate = true;

    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={{ uTime: { value: 0 } }}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { FOV_DEFAULT } from './CameraRig';

const BACKGROUND_COUNT = 2400;
const BAND_COUNT = 1600;
const CLUSTER_COUNT = 3;
const CLUSTER_SIZE = 16;
const COUNT = BACKGROUND_COUNT + BAND_COUNT + CLUSTER_COUNT * CLUSTER_SIZE;
const DOME_RADIUS = 220;
const DEFAULT_TAN = Math.tan(THREE.MathUtils.degToRad(FOV_DEFAULT / 2));

// Real stellar classification colors (O, B, A, F, G, K, M), weighted so
// the sky reads mostly white / blue-white with a few warm accents.
const STAR_COLORS = ['#9bb0ff', '#aabfff', '#cad7ff', '#f8f7ff', '#fff4ea', '#ffd2a1', '#ffcc6f'];
const STAR_WEIGHTS = [0.04, 0.1, 0.28, 0.24, 0.18, 0.1, 0.06];
// Young open clusters skew hot and blue-white.
const CLUSTER_COLORS = ['#9bb0ff', '#aabfff', '#cad7ff'];

function pickStarColor(palette = STAR_COLORS, weights = STAR_WEIGHTS) {
  const r = Math.random();
  let acc = 0;
  for (let i = 0; i < weights.length; i++) {
    acc += weights[i];
    if (r <= acc) return palette[i];
  }
  return palette[palette.length - 1];
}

function gaussianish(scale) {
  return (Math.random() + Math.random() + Math.random() - 1.5) * scale;
}

const vertexShader = `
  attribute float aPhase;
  attribute float aSize;
  attribute vec3 aColor;
  attribute float aTwinkleAmt;
  attribute float aAltitude;
  uniform float uTime;
  uniform float uZoom;
  varying float vTwinkle;
  varying vec3 vColor;
  varying float vGlow;
  varying float vExtinct;

  void main() {
    float wave = 0.5 + 0.5 * sin(uTime * 1.3 + aPhase);
    vTwinkle = mix(1.0, 0.3 + 0.7 * wave, aTwinkleAmt);
    vColor = aColor;
    vGlow = pow(clamp(aSize / 4.2, 0.0, 1.0), 4.0);
    vExtinct = smoothstep(-0.08, 0.32, aAltitude);

    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    float dist = max(-mvPosition.z, 0.001);
    gl_PointSize = clamp(aSize * uZoom * (300.0 / dist), 1.0, 16.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const fragmentShader = `
  varying float vTwinkle;
  varying vec3 vColor;
  varying float vGlow;
  varying float vExtinct;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    float core = smoothstep(0.42, 0.06, d);
    float halo = smoothstep(0.5, 0.0, d) * vGlow * 0.55;

    float spikeX = smoothstep(1.0, 0.0, abs(uv.y) * 40.0) * smoothstep(0.5, 0.0, abs(uv.x));
    float spikeY = smoothstep(1.0, 0.0, abs(uv.x) * 40.0) * smoothstep(0.5, 0.0, abs(uv.y));
    float spike = (spikeX + spikeY) * vGlow * 0.6;

    float dim = mix(0.3, 1.0, vExtinct);
    vec3 warm = mix(vec3(1.2, 0.82, 0.5), vec3(1.0), vExtinct);

    float alpha = clamp((core + halo + spike) * vTwinkle * dim, 0.0, 1.0);
    gl_FragColor = vec4(vColor * warm, alpha);
  }
`;

export default function StarsDome() {
  const groupRef = useRef();
  const materialRef = useRef();
  const { camera } = useThree();

  const geometry = useMemo(() => {
    const positions = new Float32Array(COUNT * 3);
    const phases = new Float32Array(COUNT);
    const sizes = new Float32Array(COUNT);
    const colors = new Float32Array(COUNT * 3);
    const twinkleAmts = new Float32Array(COUNT);
    const altitudes = new Float32Array(COUNT);
    const color = new THREE.Color();
    const dir = new THREE.Vector3();
    let cursor = 0;

    const writeStar = (d, sizeVal, colorHex) => {
      const radius = DOME_RADIUS * THREE.MathUtils.randFloat(0.75, 1);
      positions[cursor * 3] = d.x * radius;
      positions[cursor * 3 + 1] = d.y * radius;
      positions[cursor * 3 + 2] = d.z * radius;
      altitudes[cursor] = d.y;

      phases[cursor] = Math.random() * Math.PI * 2;
      sizes[cursor] = sizeVal;
      twinkleAmts[cursor] = Math.random() < 0.12 ? THREE.MathUtils.randFloat(0.5, 1) : 0;

      color.set(colorHex);
      colors[cursor * 3] = color.r;
      colors[cursor * 3 + 1] = color.g;
      colors[cursor * 3 + 2] = color.b;
      cursor += 1;
    };

    // General background field, scattered uniformly across the sky.
    for (let i = 0; i < BACKGROUND_COUNT; i++) {
      dir.set(
        THREE.MathUtils.randFloatSpread(2),
        THREE.MathUtils.randFloatSpread(2),
        THREE.MathUtils.randFloatSpread(2)
      );
      if (dir.lengthSq() < 0.0001) dir.set(0, 1, 0);
      dir.normalize();
      writeStar(dir, 0.8 + Math.pow(Math.random(), 3.2) * 3.4, pickStarColor());
    }

    // A soft Milky Way band along a fixed tilted great circle.
    const bandNormal = new THREE.Vector3(1, 0.35, 0.25).normalize();
    const arbitrary = Math.abs(bandNormal.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
    const bandU = new THREE.Vector3().crossVectors(bandNormal, arbitrary).normalize();
    const bandV = new THREE.Vector3().crossVectors(bandNormal, bandU);
    for (let i = 0; i < BAND_COUNT; i++) {
      const t = Math.random() * Math.PI * 2;
      const off = gaussianish(0.16);
      dir
        .copy(bandU)
        .multiplyScalar(Math.cos(t))
        .addScaledVector(bandV, Math.sin(t))
        .addScaledVector(bandNormal, off)
        .normalize();
      writeStar(dir, 0.5 + Math.pow(Math.random(), 4.5) * 1.6, pickStarColor());
    }

    // A few tight open-cluster groupings, like the Pleiades.
    for (let c = 0; c < CLUSTER_COUNT; c++) {
      const center = new THREE.Vector3(
        THREE.MathUtils.randFloatSpread(2),
        THREE.MathUtils.randFloat(0.1, 1),
        THREE.MathUtils.randFloatSpread(2)
      ).normalize();
      for (let i = 0; i < CLUSTER_SIZE; i++) {
        dir
          .set(gaussianish(0.05), gaussianish(0.05), gaussianish(0.05))
          .add(center)
          .normalize();
        writeStar(dir, 1.1 + Math.pow(Math.random(), 2) * 1.8, pickStarColor(CLUSTER_COLORS, [0.4, 0.35, 0.25]));
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('aTwinkleAmt', new THREE.BufferAttribute(twinkleAmts, 1));
    geometry.setAttribute('aAltitude', new THREE.BufferAttribute(altitudes, 1));

    return geometry;
  }, []);

  useFrame((state, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.004;
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      const zoomTan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      materialRef.current.uniforms.uZoom.value = DEFAULT_TAN / zoomTan;
    }
  });

  return (
    <group ref={groupRef}>
      <points geometry={geometry} frustumCulled={false}>
        <shaderMaterial
          ref={materialRef}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={{ uTime: { value: 0 }, uZoom: { value: 1 } }}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

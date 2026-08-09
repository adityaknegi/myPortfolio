'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const POOL_SIZE = 2;
const MIN_INTERVAL_S = 6;
const MAX_INTERVAL_S = 15;

const trailVertex = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const trailFragment = `
  varying vec2 vUv;
  uniform float uOpacity;
  void main() {
    float head = smoothstep(0.0, 1.0, vUv.x);
    float edge = 1.0 - abs(vUv.y - 0.5) * 2.0;
    gl_FragColor = vec4(1.0, 1.0, 1.0, head * edge * uOpacity);
  }
`;

function randomSkyPoint() {
  const yaw = THREE.MathUtils.degToRad(THREE.MathUtils.randFloatSpread(140));
  const pitch = THREE.MathUtils.degToRad(THREE.MathUtils.randFloat(25, 65));
  const dist = 150;
  return new THREE.Vector3(
    Math.sin(yaw) * Math.cos(pitch) * dist,
    Math.sin(pitch) * dist,
    -Math.cos(yaw) * Math.cos(pitch) * dist
  );
}

export default function ShootingStars({ active }) {
  const pool = useMemo(() => {
    const xAxis = new THREE.Vector3(1, 0, 0);
    return new Array(POOL_SIZE).fill(null).map(() => {
      const geometry = new THREE.PlaneGeometry(1, 1, 1, 1);
      const material = new THREE.ShaderMaterial({
        vertexShader: trailVertex,
        fragmentShader: trailFragment,
        uniforms: { uOpacity: { value: 0 } },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.visible = false;
      mesh.userData = {
        life: 0,
        duration: 1,
        start: new THREE.Vector3(),
        end: new THREE.Vector3(),
        xAxis,
      };
      return mesh;
    });
  }, []);

  const nextSpawn = useRef(2);
  const cursor = useRef(0);

  useFrame((state, delta) => {
    const now = state.clock.elapsedTime;

    if (active && now > nextSpawn.current) {
      const mesh = pool[cursor.current % POOL_SIZE];
      cursor.current += 1;

      const start = randomSkyPoint();
      const dir = new THREE.Vector3(
        THREE.MathUtils.randFloatSpread(1.2) - 0.5,
        -THREE.MathUtils.randFloat(0.25, 0.55),
        THREE.MathUtils.randFloatSpread(1.2)
      ).normalize();
      const travel = THREE.MathUtils.randFloat(55, 95);
      const streakLength = THREE.MathUtils.randFloat(12, 20);

      mesh.userData.start.copy(start);
      mesh.userData.end.copy(start).addScaledVector(dir, travel);
      mesh.userData.life = 0;
      mesh.userData.duration = THREE.MathUtils.randFloat(0.55, 0.85);
      mesh.quaternion.setFromUnitVectors(mesh.userData.xAxis, dir);
      mesh.scale.set(streakLength, 0.22, 1);
      mesh.visible = true;

      nextSpawn.current = now + THREE.MathUtils.randFloat(MIN_INTERVAL_S, MAX_INTERVAL_S);
    }

    pool.forEach((mesh) => {
      if (!mesh.visible) return;
      mesh.userData.life += delta;
      const t = mesh.userData.life / mesh.userData.duration;
      if (t >= 1) {
        mesh.visible = false;
        return;
      }
      mesh.position.lerpVectors(mesh.userData.start, mesh.userData.end, t);
      const fadeIn = t < 0.12 ? t / 0.12 : 1;
      const fadeOut = t > 0.5 ? 1 - (t - 0.5) / 0.5 : 1;
      mesh.material.uniforms.uOpacity.value = Math.max(0, fadeIn * fadeOut) * 0.85;
    });
  });

  return (
    <group>
      {pool.map((mesh, i) => (
        <primitive key={i} object={mesh} />
      ))}
    </group>
  );
}

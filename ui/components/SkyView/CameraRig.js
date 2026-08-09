'use client';

import { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { playWhoosh } from './audio';

const YAW_SWING = THREE.MathUtils.degToRad(30);
const PITCH_SWING = THREE.MathUtils.degToRad(26);
const PITCH_REST = THREE.MathUtils.degToRad(34);
const PITCH_MIN = THREE.MathUtils.degToRad(-6);
const PITCH_MAX = THREE.MathUtils.degToRad(70);

// Matches Moon.js's default position direction, so double-tap recenters onto it.
const MOON_YAW = THREE.MathUtils.degToRad(12);
const MOON_PITCH = THREE.MathUtils.degToRad(32);

export const FOV_DEFAULT = 70;
const FOV_MIN = 52;

const lookDir = new THREE.Vector3();

export default function CameraRig({ active, recenterSignal }) {
  const { camera, gl } = useThree();
  const pointer = useRef({ x: 0, y: 0 });
  const current = useRef({ yaw: 0, pitch: PITCH_REST, fov: FOV_DEFAULT });
  const targetFov = useRef(FOV_DEFAULT);
  const recenter = useRef({ active: false, from: { yaw: 0, pitch: PITCH_REST }, start: 0 });
  const lastWhoosh = useRef(0);

  useEffect(() => {
    const dom = gl.domElement;

    const handlePointerMove = (e) => {
      const rect = dom.getBoundingClientRect();
      pointer.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.current.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    };

    const handleWheel = (e) => {
      if (!active) return;
      e.preventDefault();
      targetFov.current = THREE.MathUtils.clamp(
        targetFov.current + e.deltaY * 0.03,
        FOV_MIN,
        FOV_DEFAULT
      );
      const now = performance.now();
      if (now - lastWhoosh.current > 500) {
        playWhoosh(Math.min(1, Math.abs(e.deltaY) / 100));
        lastWhoosh.current = now;
      }
    };

    dom.addEventListener('pointermove', handlePointerMove);
    dom.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      dom.removeEventListener('pointermove', handlePointerMove);
      dom.removeEventListener('wheel', handleWheel);
    };
  }, [gl, active]);

  useEffect(() => {
    if (!recenterSignal) return;
    recenter.current = {
      active: true,
      from: { yaw: current.current.yaw, pitch: current.current.pitch },
      start: performance.now(),
    };
    playWhoosh(0.6);
  }, [recenterSignal]);

  useFrame((_, delta) => {
    if (recenter.current.active) {
      const t = Math.min(1, (performance.now() - recenter.current.start) / 1000);
      const eased = 1 - Math.pow(1 - t, 3);
      current.current.yaw = THREE.MathUtils.lerp(recenter.current.from.yaw, MOON_YAW, eased);
      current.current.pitch = THREE.MathUtils.lerp(recenter.current.from.pitch, MOON_PITCH, eased);
      if (t >= 1) recenter.current.active = false;
    } else if (active) {
      const targetYaw = pointer.current.x * YAW_SWING;
      const targetPitch = THREE.MathUtils.clamp(
        PITCH_REST - pointer.current.y * PITCH_SWING,
        PITCH_MIN,
        PITCH_MAX
      );
      const damp = 1 - Math.pow(0.001, delta);
      current.current.yaw = THREE.MathUtils.lerp(current.current.yaw, targetYaw, damp);
      current.current.pitch = THREE.MathUtils.lerp(current.current.pitch, targetPitch, damp);
    }

    current.current.fov = THREE.MathUtils.lerp(
      current.current.fov,
      targetFov.current,
      1 - Math.pow(0.0005, delta)
    );
    if (Math.abs(camera.fov - current.current.fov) > 0.01) {
      camera.fov = current.current.fov;
      camera.updateProjectionMatrix();
    }

    const { yaw, pitch } = current.current;
    lookDir.set(
      Math.sin(yaw) * Math.cos(pitch),
      Math.sin(pitch),
      -Math.cos(yaw) * Math.cos(pitch)
    );
    camera.lookAt(lookDir);
  });

  return null;
}

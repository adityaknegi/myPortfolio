'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import { Canvas } from '@react-three/fiber';
import Scene from './Scene';

const IDLE_SPEED = 0.6;
const MIN_SPEED = 0.15;
const MAX_SPEED = 34;
const BOOST_SPEED = 26;
const BOOST_DURATION_MS = 900;

export default function Exploration() {
  const speedRef = useRef(IDLE_SPEED);
  const boostTimeout = useRef(null);
  const lastTap = useRef(0);
  const [hintVisible, setHintVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setHintVisible(false), 4500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => () => clearTimeout(boostTimeout.current), []);

  const handleWheel = useCallback((e) => {
    e.preventDefault();
    setHintVisible(false);
    const delta = -e.deltaY;
    speedRef.current = Math.min(
      MAX_SPEED,
      Math.max(MIN_SPEED, speedRef.current + delta * 0.03)
    );
  }, []);

  const triggerBoost = useCallback(() => {
    setHintVisible(false);
    speedRef.current = BOOST_SPEED;
    clearTimeout(boostTimeout.current);
    boostTimeout.current = setTimeout(() => {
      speedRef.current = IDLE_SPEED;
    }, BOOST_DURATION_MS);
  }, []);

  const handleTouchEnd = useCallback(() => {
    const now = Date.now();
    if (now - lastTap.current < 300) {
      triggerBoost();
    }
    lastTap.current = now;
  }, [triggerBoost]);

  return (
    <div
      className="relative h-screen w-full touch-none select-none overflow-hidden bg-black"
      onWheel={handleWheel}
      onDoubleClick={triggerBoost}
      onTouchEnd={handleTouchEnd}
    >
      <Canvas gl={{ antialias: true }} dpr={[1, 1.75]}>
        <Scene speedRef={speedRef} />
      </Canvas>

      <div
        className={`pointer-events-none absolute inset-x-0 bottom-8 flex justify-center transition-opacity duration-1000 ${
          hintVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">
          drag to look &middot; scroll or pinch to warp &middot; double-tap to boost
        </p>
      </div>

      <div className="pointer-events-none absolute left-6 top-6">
        <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/30">
          /exploration
        </span>
      </div>
    </div>
  );
}

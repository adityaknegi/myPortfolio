'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Canvas } from '@react-three/fiber';
import { motion } from 'framer-motion';
import SkyScene from './SkyScene';
import { unlockAudio, playWhoosh, playChime } from './audio';

const CLOSED_HOLD_MS = 500;
const OPEN_DURATION_S = 1.8;
const CLOSE_DURATION_S = 2.4;
const IDLE_TIMEOUT_MS = 15000;
const MAX_ACTIVE_DURATION_MS = 90000;

export default function SkyView() {
  const [phase, setPhase] = useState('closed');
  const [showReplay, setShowReplay] = useState(false);
  const [recenterSignal, setRecenterSignal] = useState(0);
  const lastTap = useRef(0);
  const lastInteraction = useRef(Date.now());
  const activeStart = useRef(0);

  // Browsers block audio until a user gesture; try immediately, then
  // catch up silently on the first interaction if it was blocked.
  useEffect(() => {
    unlockAudio();
    const handleFirstGesture = () => unlockAudio();
    window.addEventListener('pointerdown', handleFirstGesture, { once: true });
    window.addEventListener('touchstart', handleFirstGesture, { once: true });
    window.addEventListener('keydown', handleFirstGesture, { once: true });
    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('touchstart', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };
  }, []);

  useEffect(() => {
    if (phase !== 'closed') return;
    const t = setTimeout(() => setPhase('opening'), CLOSED_HOLD_MS);
    return () => clearTimeout(t);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'opening') return;
    playWhoosh(0.25);
    const t = setTimeout(() => setPhase('active'), OPEN_DURATION_S * 1000);
    return () => clearTimeout(t);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'active') return;
    activeStart.current = Date.now();
    lastInteraction.current = Date.now();
    const id = setInterval(() => {
      const now = Date.now();
      const idleFor = now - lastInteraction.current;
      const activeFor = now - activeStart.current;
      if (idleFor > IDLE_TIMEOUT_MS || activeFor > MAX_ACTIVE_DURATION_MS) {
        setPhase('closing');
      }
    }, 1000);
    return () => clearInterval(id);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'active') return;
    let cancelled = false;
    let timeoutId;
    const tick = () => {
      timeoutId = setTimeout(() => {
        if (cancelled) return;
        playChime();
        tick();
      }, 3500 + Math.random() * 4500);
    };
    tick();
    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== 'closing') return;
    playWhoosh(0.4);
    const t = setTimeout(() => setPhase('ended'), CLOSE_DURATION_S * 1000);
    return () => clearTimeout(t);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'ended') return;
    const t = setTimeout(() => setShowReplay(true), 1200);
    return () => clearTimeout(t);
  }, [phase]);

  const markInteraction = useCallback(() => {
    lastInteraction.current = Date.now();
  }, []);

  const handleReplay = useCallback(() => {
    setShowReplay(false);
    setPhase('closed');
  }, []);

  const triggerRecenter = useCallback(() => {
    if (phase !== 'active') return;
    markInteraction();
    setRecenterSignal((c) => c + 1);
  }, [phase, markInteraction]);

  const handleTouchEnd = useCallback(() => {
    markInteraction();
    const now = Date.now();
    if (now - lastTap.current < 300) triggerRecenter();
    lastTap.current = now;
  }, [triggerRecenter, markInteraction]);

  const lidsOpen = phase === 'opening' || phase === 'active';
  const lidDuration = phase === 'opening' ? OPEN_DURATION_S : CLOSE_DURATION_S;

  return (
    <div
      className="relative h-screen w-full touch-none select-none overflow-hidden bg-black"
      onPointerMove={markInteraction}
      onWheel={markInteraction}
      onDoubleClick={triggerRecenter}
      onTouchEnd={handleTouchEnd}
    >
      <Canvas
        gl={{ antialias: true }}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 0], fov: 70, near: 0.1, far: 2000 }}
      >
        <SkyScene active={phase === 'active'} recenterSignal={recenterSignal} />
      </Canvas>

      <svg
        className="pointer-events-none absolute inset-x-0 bottom-0 w-full"
        style={{ height: '9vh' }}
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
      >
        <path
          d="M0,80 L120,55 L260,90 L400,40 L560,95 L720,60 L900,100 L1080,50 L1260,85 L1440,65 L1440,120 L0,120 Z"
          fill="#01020a"
          opacity="0.9"
        />
      </svg>

      <motion.div
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2"
        style={{ background: '#020308' }}
        animate={{ y: lidsOpen ? '-100%' : '0%' }}
        transition={{ duration: lidDuration, ease: [0.65, 0, 0.35, 1] }}
      />
      <motion.div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2"
        style={{ background: '#020308' }}
        animate={{ y: lidsOpen ? '100%' : '0%' }}
        transition={{ duration: lidDuration, ease: [0.65, 0, 0.35, 1] }}
      />

      {phase === 'ended' && showReplay && (
        <button onClick={handleReplay} className="absolute inset-0 flex items-center justify-center">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-white/30">
            tap to dream again
          </span>
        </button>
      )}

      <div className="pointer-events-none absolute left-6 top-6">
        <span
          className={`font-mono text-[11px] uppercase tracking-[0.3em] text-white/30 transition-opacity duration-1000 ${
            phase === 'active' ? 'opacity-100' : 'opacity-0'
          }`}
        >
          /looking-at-sky
        </span>
      </div>
    </div>
  );
}

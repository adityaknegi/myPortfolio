'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GameCanvas from './GameCanvas';

export default function CountdownScreen({
  rocketY,
  obstacles,
  particles,
  distance,
  moonDistance,
  isReturning,
  isInvulnerable,
  countdown
}) {
  return (
    <motion.div
      key="countdown"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative"
    >
      <GameCanvas
        rocketY={rocketY}
        obstacles={obstacles}
        particles={particles}
        distance={distance}
        moonDistance={moonDistance}
        isReturning={isReturning}
        isInvulnerable={isInvulnerable}
        onThrustStart={() => {}}
        onThrustEnd={() => {}}
      />

      {/* Countdown Overlay */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <AnimatePresence mode="wait">
          {countdown > 0 ? (
            <motion.div
              key={countdown}
              initial={{ scale: 0, rotate: -180, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              exit={{ scale: 2, opacity: 0 }}
              transition={{ type: "spring", bounce: 0.5, duration: 0.6 }}
              className="text-center"
            >
              <div className="text-[200px] font-bold bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent drop-shadow-2xl">
                {countdown}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="go"
              initial={{ scale: 0, y: 50 }}
              animate={{ scale: [1, 1.2, 1], y: 0 }}
              exit={{ scale: 0, y: -50 }}
              transition={{ type: "spring", bounce: 0.6 }}
              className="text-center"
            >
              <div className="text-[150px] font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent drop-shadow-2xl">
                GO!
              </div>
              <motion.div
                animate={{ scale: [1, 1.5], opacity: [1, 0] }}
                transition={{ duration: 0.5 }}
                className="text-6xl"
              >
                🚀
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

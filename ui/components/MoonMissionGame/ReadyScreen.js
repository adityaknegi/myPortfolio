'use client';

import React from 'react';
import { motion } from 'framer-motion';
import GameCanvas from './GameCanvas';

export default function ReadyScreen({
  rocketY,
  obstacles,
  particles,
  distance,
  moonDistance,
  isReturning,
  isInvulnerable,
  onStart
}) {
  return (
    <motion.div
      key="ready"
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

      {/* Tap to Launch Overlay */}
      <motion.div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={onStart}
        onTouchStart={onStart}
      >
        <motion.div
          className="text-center space-y-8 px-8"
          initial={{ scale: 0.8, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ type: "spring", bounce: 0.4 }}
        >
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="text-8xl"
          >
            🚀
          </motion.div>

          <div className="space-y-4">
            <h2 className="text-5xl font-bold text-white">
              Ready to Launch?
            </h2>
            <p className="text-2xl text-gray-300">
              Tap anywhere to begin your mission
            </p>
          </div>

          <motion.div
            animate={{
              y: [0, -10, 0],
              opacity: [1, 0.6, 1],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="text-6xl"
          >
            👆
          </motion.div>

          <div className="text-gray-400 text-lg space-y-2">
            <p>🎮 <strong>Hold</strong> to thrust up</p>
            <p>🌌 <strong>Release</strong> to fall down</p>
            <p>🎯 Navigate through gaps</p>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

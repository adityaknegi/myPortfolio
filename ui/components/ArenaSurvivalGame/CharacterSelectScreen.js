'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function CharacterSelectScreen({ characters, onSelect, highScore, onLeaderboard }) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-6xl w-full"
    >
      {/* Title */}
      <div className="text-center mb-12">
        <motion.h1
          className="text-7xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent"
          animate={{
            backgroundPosition: ['0%', '100%', '0%'],
          }}
          transition={{ duration: 5, repeat: Infinity }}
        >
          🎮 Survival Arena
        </motion.h1>
        <p className="text-2xl text-gray-400">
          Collect fruits, avoid hazards, survive as long as possible!
        </p>

        {highScore > 0 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="mt-4 inline-block bg-yellow-500/20 border-2 border-yellow-500 px-6 py-2 rounded-full"
          >
            <span className="text-yellow-400 font-bold text-xl">
              🏆 High Score: {highScore}
            </span>
          </motion.div>
        )}
      </div>

      {/* Character Selection */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-6 text-center">
          Choose Your Character
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Object.keys(characters).map((key, index) => {
            const character = characters[key];
            return (
              <motion.button
                key={key}
                onClick={() => onSelect(key)}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.1, y: -10 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-2xl border-2 border-gray-700 hover:border-purple-500 transition-all shadow-lg hover:shadow-purple-500/50 group"
              >
                <motion.div
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.2,
                  }}
                  className="text-7xl mb-3"
                >
                  {character.emoji}
                </motion.div>

                <div className="text-xl font-bold text-white mb-2">
                  {character.name}
                </div>

                <div className="text-sm text-gray-400">
                  <div>Size: {character.size}px</div>
                  <div>Speed: {character.speed}</div>
                </div>

                <div className="mt-3 flex items-center justify-center gap-1">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: character.color }}
                  />
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: character.color }}
                  />
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: character.color }}
                  />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* How to Play */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="bg-gray-800/50 p-6 rounded-2xl border border-gray-700 backdrop-blur-sm"
      >
        <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
          <span>📖</span> How to Play
        </h3>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Controls */}
          <div>
            <h4 className="text-lg font-bold text-purple-400 mb-2">🎮 Controls</h4>
            <ul className="text-gray-300 space-y-1 text-sm">
              <li>• Arrow Keys / WASD</li>
              <li>• Mobile: Virtual Joystick</li>
              <li>• SPACE: Pause</li>
            </ul>
          </div>

          {/* Collect */}
          <div>
            <h4 className="text-lg font-bold text-green-400 mb-2">✅ Collect</h4>
            <ul className="text-gray-300 space-y-1 text-sm">
              <li>🍎 Apple (+1 energy)</li>
              <li>🍌 Banana (+2 energy)</li>
              <li>🥭 Mango (+3 energy)</li>
              <li>🍉 Watermelon (+5 energy)</li>
              <li>⭐ Shield Star (invincible!)</li>
            </ul>
          </div>

          {/* Avoid */}
          <div>
            <h4 className="text-lg font-bold text-red-400 mb-2">❌ Avoid</h4>
            <ul className="text-gray-300 space-y-1 text-sm">
              <li>🪨 Rocks (-1 energy)</li>
              <li>🗿 Large Rocks (-2 energy)</li>
              <li>💣 Bombs (-5 energy)</li>
              <li>🐍 Snakes (chase you!)</li>
              <li>⚡ Electric Balls (fast!)</li>
            </ul>
          </div>
        </div>

        <div className="mt-6 p-4 bg-purple-900/30 rounded-xl border border-purple-700/50">
          <p className="text-purple-300 text-center font-bold">
            💡 Tip: Difficulty increases every 30 seconds. Survive as long as possible!
          </p>
        </div>
      </motion.div>

      {/* Footer Buttons */}
      <div className="mt-8 flex justify-center gap-4">
        <button
          onClick={onLeaderboard}
          className="bg-yellow-600 hover:bg-yellow-700 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg"
        >
          🏆 Leaderboard
        </button>
      </div>

      {/* Animated Background Elements - Client-side only to avoid hydration mismatch */}
      {isMounted && (
        <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-4xl opacity-20"
              initial={{
                x: Math.random() * 1920,
                y: -50,
              }}
              animate={{
                y: 1080,
                rotate: 360,
              }}
              transition={{
                duration: 10 + Math.random() * 10,
                repeat: Infinity,
                delay: Math.random() * 5,
              }}
            >
              {['🍎', '🍌', '🥭', '🍉', '⭐', '🪨', '💣'][Math.floor(Math.random() * 7)]}
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}

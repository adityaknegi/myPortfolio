'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function MenuScreen({
  difficulty,
  setDifficulty,
  DIFFICULTIES,
  onPlay,
  onLeaderboard,
  onHowToPlay,
  highScore,
  isSupabaseConfigured
}) {
  return (
    <motion.div
      key="menu"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative z-10 w-full max-w-4xl px-4"
    >
      {/* Animated Earth */}
      <motion.div
        className="absolute top-20 left-10 w-32 h-32 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 shadow-2xl"
        animate={{
          y: [0, -20, 0],
          rotate: [0, 360],
        }}
        transition={{
          y: {
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          },
          rotate: {
            duration: 60,
            repeat: Infinity,
            ease: "linear"
          }
        }}
      >
        {/* Earth continents */}
        <div className="absolute top-8 left-8 w-12 h-12 rounded-full bg-green-600 opacity-60" />
        <div className="absolute bottom-10 right-6 w-16 h-10 rounded-full bg-green-600 opacity-50" />
      </motion.div>

      {/* Animated Moon */}
      <motion.div
        className="absolute top-32 right-16 w-24 h-24 rounded-full bg-gradient-to-br from-gray-200 to-gray-400 shadow-2xl"
        animate={{
          y: [0, 15, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        {/* Moon craters */}
        <div className="absolute top-4 left-6 w-6 h-6 rounded-full bg-gray-500 opacity-40" />
        <div className="absolute bottom-6 right-8 w-4 h-4 rounded-full bg-gray-500 opacity-30" />
        <div className="absolute top-12 right-4 w-5 h-5 rounded-full bg-gray-500 opacity-35" />
      </motion.div>

      {/* Main Content */}
      <div className="text-center space-y-8 py-12">
        {/* Title */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-4"
        >
          <h1 className="text-7xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Moon Mission
          </h1>
          <p className="text-2xl text-gray-300 max-w-2xl mx-auto">
            Navigate from Earth to the Moon and back in this thrilling space adventure
          </p>
        </motion.div>

        {/* High Score */}
        {highScore > 0 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring" }}
            className="inline-block"
          >
            <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-gray-900 px-8 py-3 rounded-full font-bold text-xl shadow-lg">
              🏆 High Score: {highScore}
            </div>
          </motion.div>
        )}

        {/* Difficulty Selector */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-gray-800/60 backdrop-blur-xl p-8 rounded-3xl border border-gray-700/50 shadow-2xl"
        >
          <h2 className="text-3xl font-bold text-white mb-6">Select Difficulty</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.entries(DIFFICULTIES).map(([key, config]) => (
              <motion.button
                key={key}
                onClick={() => setDifficulty(key)}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className={`relative p-6 rounded-2xl transition-all duration-300 overflow-hidden ${
                  difficulty === key
                    ? 'bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-xl shadow-blue-500/50'
                    : 'bg-gray-700/50 text-gray-300 hover:bg-gray-600/50 border border-gray-600'
                }`}
              >
                {difficulty === key && (
                  <motion.div
                    layoutId="selectedDifficulty"
                    className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <div className="relative z-10">
                  <div className="font-bold text-xl mb-2">{config.name}</div>
                  <div className="text-xs opacity-80 mb-3">{config.description}</div>
                  <div className="text-sm font-semibold text-yellow-400">
                    {config.scoreMultiplier}x Points
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="space-y-4"
        >
          <motion.button
            onClick={onPlay}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full max-w-md mx-auto block bg-gradient-to-r from-green-500 to-blue-600 text-white px-12 py-5 rounded-2xl text-2xl font-bold shadow-2xl hover:shadow-green-500/50 transition-all"
          >
            🚀 Launch Mission
          </motion.button>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 max-w-2xl mx-auto">
            {isSupabaseConfigured() && (
              <motion.button
                onClick={onLeaderboard}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-gray-700/70 hover:bg-gray-600/70 text-white px-6 py-3 rounded-xl font-semibold transition-all backdrop-blur-sm border border-gray-600"
              >
                🏆 Leaderboard
              </motion.button>
            )}

            <motion.button
              onClick={onHowToPlay}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-gray-700/70 hover:bg-gray-600/70 text-white px-6 py-3 rounded-xl font-semibold transition-all backdrop-blur-sm border border-gray-600"
            >
              📖 How to Play
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-gray-700/70 hover:bg-gray-600/70 text-white px-6 py-3 rounded-xl font-semibold transition-all backdrop-blur-sm border border-gray-600"
            >
              ⚙️ Settings
            </motion.button>
          </div>
        </motion.div>

        {/* Database Status */}
        {!isSupabaseConfigured() && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-center text-yellow-400 text-sm p-4 bg-yellow-900/20 rounded-lg border border-yellow-700/30 max-w-md mx-auto"
          >
            <p>🏆 Leaderboard offline - High scores saved locally only</p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

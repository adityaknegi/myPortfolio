'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function HowToPlayModal({ onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-gray-700"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 p-6 rounded-t-3xl">
          <div className="flex items-center justify-between">
            <h2 className="text-4xl font-bold text-white flex items-center gap-3">
              <span>📖</span> How to Play
            </h2>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 text-4xl font-bold w-12 h-12 flex items-center justify-center rounded-full hover:bg-white/20 transition-all"
            >
              ×
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 space-y-8">
          {/* Mission */}
          <section className="space-y-4">
            <h3 className="text-3xl font-bold text-white flex items-center gap-2">
              🎯 Mission Objective
            </h3>
            <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700">
              <p className="text-xl text-gray-300 leading-relaxed">
                Pilot your rocket from <strong className="text-blue-400">Earth 🌍</strong> to the <strong className="text-gray-300">Moon 🌕</strong> and safely return home. Navigate through space obstacles, collect points, and become a space legend!
              </p>
            </div>
          </section>

          {/* Controls */}
          <section className="space-y-4">
            <h3 className="text-3xl font-bold text-white flex items-center gap-2">
              🎮 Controls
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-blue-900/50 to-blue-800/30 p-6 rounded-xl border border-blue-700/50">
                <div className="text-4xl mb-3">🖥️</div>
                <h4 className="text-xl font-bold text-white mb-2">Desktop</h4>
                <ul className="space-y-2 text-gray-300">
                  <li>• <strong>SPACEBAR</strong> - Thrust up</li>
                  <li>• <strong>UP ARROW</strong> - Thrust up</li>
                  <li>• <strong>MOUSE CLICK</strong> - Thrust up</li>
                  <li>• <strong>HOLD</strong> for continuous thrust</li>
                </ul>
              </div>
              <div className="bg-gradient-to-br from-purple-900/50 to-purple-800/30 p-6 rounded-xl border border-purple-700/50">
                <div className="text-4xl mb-3">📱</div>
                <h4 className="text-xl font-bold text-white mb-2">Mobile</h4>
                <ul className="space-y-2 text-gray-300">
                  <li>• <strong>TAP</strong> anywhere to thrust</li>
                  <li>• <strong>HOLD</strong> for continuous thrust</li>
                  <li>• Works in fullscreen mode</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Gameplay */}
          <section className="space-y-4">
            <h3 className="text-3xl font-bold text-white flex items-center gap-2">
              🚀 Gameplay
            </h3>
            <div className="space-y-3">
              <div className="bg-gray-800/50 p-4 rounded-xl border-l-4 border-blue-500">
                <p className="text-gray-300"><strong className="text-blue-400">Thrust:</strong> Hold to apply continuous upward thrust</p>
              </div>
              <div className="bg-gray-800/50 p-4 rounded-xl border-l-4 border-purple-500">
                <p className="text-gray-300"><strong className="text-purple-400">Gravity:</strong> Release to let gravity pull you down</p>
              </div>
              <div className="bg-gray-800/50 p-4 rounded-xl border-l-4 border-green-500">
                <p className="text-gray-300"><strong className="text-green-400">Navigate:</strong> Time your thrusts to pass through gaps</p>
              </div>
              <div className="bg-gray-800/50 p-4 rounded-xl border-l-4 border-yellow-500">
                <p className="text-gray-300"><strong className="text-yellow-400">Avoid:</strong> Don't hit obstacles or screen edges</p>
              </div>
            </div>
          </section>

          {/* Lives */}
          <section className="space-y-4">
            <h3 className="text-3xl font-bold text-white flex items-center gap-2">
              ❤️ Lives System
            </h3>
            <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700">
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start gap-3">
                  <span className="text-2xl">❤️</span>
                  <span>Start with <strong className="text-red-400">10 lives</strong></span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-2xl">💥</span>
                  <span>Lose 1 life per collision</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-2xl">🛡️</span>
                  <span>Respawn with <strong className="text-blue-400">2-second invulnerability</strong></span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-2xl">💀</span>
                  <span>Game over when all lives are lost</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Scoring */}
          <section className="space-y-4">
            <h3 className="text-3xl font-bold text-white flex items-center gap-2">
              🏆 Scoring
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-green-900/30 p-6 rounded-xl border border-green-700/50">
                <div className="text-4xl mb-2">🎯</div>
                <h4 className="text-xl font-bold text-white mb-2">Base Points</h4>
                <p className="text-gray-300">10 points per obstacle avoided</p>
              </div>
              <div className="bg-yellow-900/30 p-6 rounded-xl border border-yellow-700/50">
                <div className="text-4xl mb-2">⚡</div>
                <h4 className="text-xl font-bold text-white mb-2">Difficulty Multiplier</h4>
                <ul className="text-gray-300 space-y-1">
                  <li>Easy: 1x</li>
                  <li>Normal: 1.5x</li>
                  <li>Hard: 2x</li>
                  <li>Expert: 3x</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Tips */}
          <section className="space-y-4">
            <h3 className="text-3xl font-bold text-white flex items-center gap-2">
              💡 Pro Tips
            </h3>
            <div className="bg-gradient-to-br from-yellow-900/30 to-orange-900/30 p-6 rounded-xl border border-yellow-700/50 space-y-3">
              <p className="text-gray-300">✨ Use <strong>small, controlled bursts</strong> of thrust instead of holding continuously</p>
              <p className="text-gray-300">🎯 Look ahead - plan your movements before obstacles arrive</p>
              <p className="text-gray-300">🛡️ Use your <strong>invulnerability wisely</strong> after respawning</p>
              <p className="text-gray-300">🌟 Start with Easy mode to learn the physics</p>
              <p className="text-gray-300">🖥️ Use <strong>fullscreen mode</strong> for best experience</p>
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-gray-900 p-6 rounded-b-3xl border-t border-gray-700">
          <button
            onClick={onClose}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl text-xl font-bold hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg"
          >
            Got it! Let's Play 🚀
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

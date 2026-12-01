'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

// Per-table display config so the same modal serves both games.
const TABLES = {
  moon_mission_scores: {
    emptyHint: 'Be the first to complete the mission.',
    completedFilter: true,
    stats: (s) => [
      `🚀 ${(s.distance ?? 0).toLocaleString()} km`,
      `✨ ${s.obstacles_avoided ?? 0} avoided`,
      s.time_taken ? `⏱️ ${formatTime(s.time_taken)}` : null,
    ],
  },
  arena_survival_leaderboard: {
    emptyHint: 'Be the first to survive the arena.',
    completedFilter: false,
    stats: (s) => [
      `⏱️ ${formatTime(Math.floor(s.survival_time ?? 0))} survived`,
      `🍎 ${s.fruits_collected ?? 0} fruits`,
      `🔥 ${s.max_combo ?? 0} max combo`,
      s.difficulty_reached ? `🏟️ ${s.difficulty_reached}` : null,
    ],
  },
};

function formatTime(seconds) {
  if (!seconds) return 'N/A';
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export default function Leaderboard({ onClose, tableName = 'moon_mission_scores' }) {
  const table = TABLES[tableName] || TABLES.moon_mission_scores;
  const [scores, setScores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all, completed, today

  useEffect(() => {
    fetchScores();
  }, [filter, tableName]);

  const fetchScores = async () => {
    setLoading(true);

    if (!isSupabaseConfigured()) {
      setScores([]);
      setLoading(false);
      return;
    }

    try {
      let query = supabase
        .from(tableName)
        .select('*')
        .order('score', { ascending: false })
        .limit(20);

      if (filter === 'completed' && table.completedFilter) {
        query = query.eq('mission_completed', true);
      } else if (filter === 'today') {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        query = query.gte('created_at', today.toISOString());
      }

      const { data, error } = await query;

      if (error) throw error;

      setScores(data || []);
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  const getMedalEmoji = (index) => {
    switch (index) {
      case 0:
        return '🥇';
      case 1:
        return '🥈';
      case 2:
        return '🥉';
      default:
        return `${index + 1}.`;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-gray-800 rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-bold text-white">🏆 Leaderboard</h2>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 text-3xl font-bold w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/20 transition-all"
            >
              ×
            </button>
          </div>

          {/* Filter tabs */}
          <div className="flex gap-2 mt-4">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                filter === 'all'
                  ? 'bg-white text-blue-600'
                  : 'bg-white/20 text-white hover:bg-white/30'
              }`}
            >
              All Time
            </button>
            {table.completedFilter && (
              <button
                onClick={() => setFilter('completed')}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  filter === 'completed'
                    ? 'bg-white text-blue-600'
                    : 'bg-white/20 text-white hover:bg-white/30'
                }`}
              >
                Completed Only
              </button>
            )}
            <button
              onClick={() => setFilter('today')}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                filter === 'today'
                  ? 'bg-white text-blue-600'
                  : 'bg-white/20 text-white hover:bg-white/30'
              }`}
            >
              Today
            </button>
          </div>
        </div>

        {/* Scores list */}
        <div className="overflow-y-auto max-h-[calc(90vh-180px)] p-6">
          {loading ? (
            <div className="text-center py-12 text-gray-400">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
              <p className="mt-4">Loading scores...</p>
            </div>
          ) : scores.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <p className="text-xl">No scores yet!</p>
              <p className="mt-2">{table.emptyHint}</p>
            </div>
          ) : (
            <div className="space-y-3">
              {scores.map((score, index) => (
                <motion.div
                  key={score.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`bg-gray-700/50 rounded-xl p-4 hover:bg-gray-700 transition-all ${
                    index < 3 ? 'border-2 border-yellow-500/50' : ''
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="text-2xl font-bold w-12 text-center">
                        {getMedalEmoji(index)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-white font-semibold text-lg">
                            {score.player_name}
                          </span>
                          {score.mission_completed && (
                            <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full font-semibold">
                              ✓ Completed
                            </span>
                          )}
                        </div>
                        <div className="text-sm text-gray-400 mt-1">
                          {formatDate(score.created_at)}
                        </div>
                      </div>
                    </div>

                    <div className="text-right space-y-1">
                      <div className="text-2xl font-bold text-yellow-400">
                        {score.score.toLocaleString()}
                      </div>
                      <div className="text-xs text-gray-400 space-y-0.5">
                        {table.stats(score).filter(Boolean).map((line) => (
                          <div key={line}>{line}</div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-gray-900 px-6 py-4 text-center text-gray-400 text-sm">
          {scores.length > 0 && (
            <p>
              Showing top {scores.length} score{scores.length !== 1 ? 's' : ''}
            </p>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

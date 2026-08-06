'use client';

import React, { useRef, useEffect } from 'react';

const ARENA_CONFIG = {
  width: 800,
  height: 600,
};

const ITEM_TYPES = {
  APPLE: { emoji: '🍎', size: 25, color: '#FF0000' },
  BANANA: { emoji: '🍌', size: 28, color: '#FFFF00' },
  MANGO: { emoji: '🥭', size: 30, color: '#FFA500' },
  WATERMELON: { emoji: '🍉', size: 35, color: '#00FF00' },
  SHIELD_STAR: { emoji: '⭐', size: 32, color: '#FFD700' },
  MAGNET: { emoji: '🧲', size: 28, color: '#C0C0C0' },
  SLOW_MOTION: { emoji: '⏱️', size: 28, color: '#00FFFF' },
  DOUBLE_SCORE: { emoji: '💎', size: 28, color: '#FF00FF' },
  ROCK: { emoji: '🪨', size: 30, color: '#808080' },
  LARGE_ROCK: { emoji: '🗿', size: 40, color: '#696969' },
  BOMB: { emoji: '💣', size: 32, color: '#FF0000' },
  SNAKE: { emoji: '🐍', size: 35, color: '#228B22' },
  DRAIN_ORB: { emoji: '🔮', size: 30, color: '#9932CC' },
  ELECTRIC_BALL: { emoji: '⚡', size: 28, color: '#FFFF00' },
};

export default function ArenaCanvas({ playerX, playerY, character, items, particles, powerups }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    // Clear canvas
    ctx.clearRect(0, 0, ARENA_CONFIG.width, ARENA_CONFIG.height);

    // Draw background gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, ARENA_CONFIG.height);
    gradient.addColorStop(0, '#1a1a2e');
    gradient.addColorStop(0.5, '#16213e');
    gradient.addColorStop(1, '#0f3460');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, ARENA_CONFIG.width, ARENA_CONFIG.height);

    // Draw grid pattern
    ctx.strokeStyle = '#ffffff10';
    ctx.lineWidth = 1;
    const gridSize = 50;
    for (let x = 0; x < ARENA_CONFIG.width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, ARENA_CONFIG.height);
      ctx.stroke();
    }
    for (let y = 0; y < ARENA_CONFIG.height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(ARENA_CONFIG.width, y);
      ctx.stroke();
    }

    // Draw arena border
    ctx.strokeStyle = '#4A9EFF';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, ARENA_CONFIG.width - 4, ARENA_CONFIG.height - 4);

    // Draw particles
    particles.forEach(particle => {
      ctx.save();
      ctx.globalAlpha = particle.life / particle.maxLife;
      ctx.fillStyle = particle.color;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Draw items
    items.forEach(item => {
      const itemConfig = ITEM_TYPES[item.type];
      if (!itemConfig) return;

      ctx.save();

      // Oscillation effect
      const oscillation = Math.sin(item.oscillation || 0) * 3;

      // Glow effect for powerups and hazards
      if (['SHIELD_STAR', 'MAGNET', 'SLOW_MOTION', 'DOUBLE_SCORE'].includes(item.type)) {
        ctx.shadowBlur = 20;
        ctx.shadowColor = itemConfig.color;
      }

      if (['BOMB', 'ELECTRIC_BALL', 'DRAIN_ORB'].includes(item.type)) {
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#FF0000';
      }

      // Draw item emoji
      ctx.font = `${itemConfig.size}px Arial`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(itemConfig.emoji, item.x, item.y + oscillation);

      // Draw drain radius for Drain Orb
      if (item.type === 'DRAIN_ORB') {
        ctx.strokeStyle = '#9932CC50';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(item.x, item.y, 150, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.restore();
    });

    // Draw player with shield effect
    ctx.save();

    if (powerups.shield) {
      // Animated shield effect
      const time = Date.now() / 100;
      ctx.strokeStyle = '#FFD700';
      ctx.lineWidth = 3;
      ctx.shadowBlur = 20;
      ctx.shadowColor = '#FFD700';
      ctx.beginPath();
      ctx.arc(playerX, playerY, character.size / 2 + 10 + Math.sin(time) * 3, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Draw character
    ctx.font = `${character.size}px Arial`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(character.emoji, playerX, playerY);

    // Magnet effect
    if (powerups.magnet) {
      ctx.strokeStyle = '#C0C0C080';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.arc(playerX, playerY, 200, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    ctx.restore();
  }, [playerX, playerY, character, items, particles, powerups]);

  return (
    <div className="relative">
      <canvas
        ref={canvasRef}
        width={ARENA_CONFIG.width}
        height={ARENA_CONFIG.height}
        className="border-4 border-purple-500 rounded-lg shadow-2xl bg-gray-900"
      />

      {/* Corner Decorations */}
      <div className="absolute top-0 left-0 w-8 h-8 border-l-4 border-t-4 border-purple-400 rounded-tl-lg" />
      <div className="absolute top-0 right-0 w-8 h-8 border-r-4 border-t-4 border-purple-400 rounded-tr-lg" />
      <div className="absolute bottom-0 left-0 w-8 h-8 border-l-4 border-b-4 border-purple-400 rounded-bl-lg" />
      <div className="absolute bottom-0 right-0 w-8 h-8 border-r-4 border-b-4 border-purple-400 rounded-br-lg" />
    </div>
  );
}

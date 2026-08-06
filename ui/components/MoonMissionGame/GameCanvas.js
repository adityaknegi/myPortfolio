'use client';

import React, { useRef, useEffect } from 'react';

const GAME_CONFIG = {
  canvasHeight: 600,
  canvasWidth: 800,
  rocketSize: 40,
  obstacleWidth: 60,
};

export default function GameCanvas({
  rocketY,
  rocketX = 100,
  obstacles,
  particles,
  distance,
  moonDistance,
  isReturning,
  isInvulnerable,
  onThrustStart,
  onThrustEnd,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    // Clear canvas
    ctx.clearRect(0, 0, GAME_CONFIG.canvasWidth, GAME_CONFIG.canvasHeight);

    // Draw space background gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, GAME_CONFIG.canvasHeight);
    if (isReturning) {
      gradient.addColorStop(0, '#1a1a2e');
      gradient.addColorStop(1, '#0f3460');
    } else {
      gradient.addColorStop(0, '#0f0e17');
      gradient.addColorStop(1, '#1a1a2e');
    }
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, GAME_CONFIG.canvasWidth, GAME_CONFIG.canvasHeight);

    // Draw progress indicators
    drawProgressIndicators(ctx, distance, moonDistance, isReturning);

    // Draw obstacles
    obstacles.forEach((obstacle) => {
      drawObstacle(ctx, obstacle);
    });

    // Draw particles
    particles.forEach((particle) => {
      ctx.fillStyle = particle.color;
      ctx.globalAlpha = particle.life / 40;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    });

    // Draw rocket
    drawRocket(ctx, rocketX, rocketY, isInvulnerable);
  }, [rocketX, rocketY, obstacles, particles, distance, moonDistance, isReturning, isInvulnerable]);

  const drawProgressIndicators = (ctx, distance, moonDistance, isReturning) => {
    // Draw Earth
    const earthSize = 60;
    const earthX = 30;
    const earthY = GAME_CONFIG.canvasHeight - 80;

    ctx.fillStyle = '#4a9eff';
    ctx.beginPath();
    ctx.arc(earthX, earthY, earthSize / 2, 0, Math.PI * 2);
    ctx.fill();

    // Earth details
    ctx.fillStyle = '#2d5a3d';
    ctx.beginPath();
    ctx.arc(earthX - 8, earthY - 5, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(earthX + 10, earthY + 8, 8, 0, Math.PI * 2);
    ctx.fill();

    // Draw Moon
    const moonSize = 50;
    const moonX = GAME_CONFIG.canvasWidth - 40;
    const moonY = 50;

    ctx.fillStyle = '#d4d4d4';
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonSize / 2, 0, Math.PI * 2);
    ctx.fill();

    // Moon craters
    ctx.fillStyle = '#a8a8a8';
    ctx.beginPath();
    ctx.arc(moonX - 5, moonY - 3, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(moonX + 8, moonY + 5, 5, 0, Math.PI * 2);
    ctx.fill();

    // Draw progress line
    const progressPercent = Math.min(distance / moonDistance, 1);
    const lineY = GAME_CONFIG.canvasHeight - 20;

    ctx.strokeStyle = '#333';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(50, lineY);
    ctx.lineTo(GAME_CONFIG.canvasWidth - 50, lineY);
    ctx.stroke();

    ctx.strokeStyle = isReturning ? '#4ade80' : '#60a5fa';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(50, lineY);
    ctx.lineTo(50 + (GAME_CONFIG.canvasWidth - 100) * progressPercent, lineY);
    ctx.stroke();
  };

  const drawObstacle = (ctx, obstacle) => {
    const { x, gapY, gapSize, type } = obstacle;

    // Top obstacle
    drawObstacleSection(ctx, x, 0, gapY, type);

    // Bottom obstacle
    drawObstacleSection(ctx, x, gapY + gapSize, GAME_CONFIG.canvasHeight - gapY - gapSize, type);
  };

  const drawObstacleSection = (ctx, x, y, height, type) => {
    ctx.save();

    switch (type) {
      case 'asteroid':
        // Rocky asteroid
        ctx.fillStyle = '#6b5b4d';
        ctx.fillRect(x, y, GAME_CONFIG.obstacleWidth, height);

        // Add texture
        ctx.fillStyle = '#4a3f35';
        for (let i = 0; i < 5; i++) {
          const circleY = y + (height / 6) * (i + 1);
          ctx.beginPath();
          ctx.arc(x + Math.random() * GAME_CONFIG.obstacleWidth, circleY, 5, 0, Math.PI * 2);
          ctx.fill();
        }
        break;

      case 'satellite':
        // Satellite with panels
        ctx.fillStyle = '#5a5a5a';
        ctx.fillRect(x + 10, y, 40, height);

        ctx.fillStyle = '#3a7bc8';
        ctx.fillRect(x, y + height / 3, 10, height / 3);
        ctx.fillRect(x + 50, y + height / 3, 10, height / 3);
        break;

      case 'meteor':
        // Fiery meteor
        ctx.fillStyle = '#8b4513';
        ctx.beginPath();
        ctx.moveTo(x + GAME_CONFIG.obstacleWidth / 2, y);
        ctx.lineTo(x + GAME_CONFIG.obstacleWidth, y + height / 2);
        ctx.lineTo(x + GAME_CONFIG.obstacleWidth / 2, y + height);
        ctx.lineTo(x, y + height / 2);
        ctx.closePath();
        ctx.fill();

        // Fire trail
        ctx.fillStyle = 'rgba(255, 100, 0, 0.5)';
        ctx.beginPath();
        ctx.arc(x + GAME_CONFIG.obstacleWidth / 2, y + height / 2, 15, 0, Math.PI * 2);
        ctx.fill();
        break;

      case 'lightning':
        // Energy storm
        ctx.strokeStyle = '#ffeb3b';
        ctx.lineWidth = 3;
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#ffeb3b';

        let currentX = x + GAME_CONFIG.obstacleWidth / 2;
        let currentY = y;

        ctx.beginPath();
        ctx.moveTo(currentX, currentY);

        for (let i = 0; i < height / 20; i++) {
          currentX += (Math.random() - 0.5) * 20;
          currentY += 20;
          ctx.lineTo(currentX, currentY);
        }

        ctx.stroke();
        ctx.shadowBlur = 0;
        break;

      case 'debris':
        // Space debris
        ctx.fillStyle = '#7a7a7a';
        for (let i = 0; i < height / 15; i++) {
          const debrisY = y + i * 15;
          ctx.fillRect(x + Math.random() * 40, debrisY, 10 + Math.random() * 20, 8);
        }
        break;

      case 'comet':
        // Comet with tail
        ctx.fillStyle = '#b8d4f1';
        ctx.beginPath();
        ctx.ellipse(x + 30, y + height / 2, 20, 15, Math.PI / 4, 0, Math.PI * 2);
        ctx.fill();

        const tailGradient = ctx.createLinearGradient(x, y + height / 2, x + 60, y + height / 2);
        tailGradient.addColorStop(0, 'rgba(184, 212, 241, 0)');
        tailGradient.addColorStop(1, 'rgba(184, 212, 241, 0.7)');
        ctx.fillStyle = tailGradient;
        ctx.fillRect(x, y + height / 2 - 10, 60, 20);
        break;

      default:
        ctx.fillStyle = '#666';
        ctx.fillRect(x, y, GAME_CONFIG.obstacleWidth, height);
    }

    ctx.restore();
  };

  const drawRocket = (ctx, x, y, isInvulnerable) => {
    ctx.save();

    // Draw shield if invulnerable
    if (isInvulnerable) {
      ctx.strokeStyle = '#4a9eff';
      ctx.lineWidth = 3;
      ctx.shadowBlur = 15;
      ctx.shadowColor = '#4a9eff';
      ctx.beginPath();
      ctx.arc(x + 20, y + 15, 35, 0, Math.PI * 2);
      ctx.stroke();
      ctx.shadowBlur = 0;
    }

    // Rocket body
    ctx.fillStyle = '#e0e0e0';
    ctx.beginPath();
    ctx.moveTo(x + 20, y);
    ctx.lineTo(x + 40, y + 10);
    ctx.lineTo(x + 40, y + 30);
    ctx.lineTo(x, y + 30);
    ctx.lineTo(x, y + 10);
    ctx.closePath();
    ctx.fill();

    // Rocket nose cone
    ctx.fillStyle = '#ff6b6b';
    ctx.beginPath();
    ctx.moveTo(x + 20, y);
    ctx.lineTo(x + 35, y + 10);
    ctx.lineTo(x + 5, y + 10);
    ctx.closePath();
    ctx.fill();

    // Window
    ctx.fillStyle = '#4a9eff';
    ctx.beginPath();
    ctx.arc(x + 20, y + 15, 5, 0, Math.PI * 2);
    ctx.fill();

    // Rocket fins
    ctx.fillStyle = '#c0392b';
    ctx.beginPath();
    ctx.moveTo(x, y + 25);
    ctx.lineTo(x - 8, y + 35);
    ctx.lineTo(x, y + 30);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(x + 40, y + 25);
    ctx.lineTo(x + 48, y + 35);
    ctx.lineTo(x + 40, y + 30);
    ctx.closePath();
    ctx.fill();

    // Thruster
    ctx.fillStyle = '#3498db';
    ctx.fillRect(x + 15, y + 30, 10, 5);

    // Flame effect (always show subtle flame)
    const flameGradient = ctx.createLinearGradient(x + 20, y + 35, x + 20, y + 50);
    flameGradient.addColorStop(0, '#ff9500');
    flameGradient.addColorStop(0.5, '#ff5e00');
    flameGradient.addColorStop(1, 'rgba(255, 94, 0, 0)');

    ctx.fillStyle = flameGradient;
    ctx.beginPath();
    ctx.moveTo(x + 15, y + 35);
    ctx.lineTo(x + 20, y + 45 + Math.random() * 5);
    ctx.lineTo(x + 25, y + 35);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  };

  return (
    <div
      className="relative cursor-pointer"
      onMouseDown={onThrustStart}
      onMouseUp={onThrustEnd}
      onMouseLeave={onThrustEnd}
      onTouchStart={onThrustStart}
      onTouchEnd={onThrustEnd}
    >
      <canvas
        ref={canvasRef}
        width={GAME_CONFIG.canvasWidth}
        height={GAME_CONFIG.canvasHeight}
        className="border-4 border-gray-700 rounded-lg shadow-2xl"
      />
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white/70 text-sm">
        {isReturning ? '← Tap/Click to thrust up' : 'Tap/Click to thrust up →'}
      </div>
    </div>
  );
}

'use client';

import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function VirtualJoystick({ onMove }) {
  const joystickRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const joystickSize = 120;
  const knobSize = 50;
  const maxDistance = (joystickSize - knobSize) / 2;

  const handleStart = (clientX, clientY) => {
    setIsDragging(true);
    updatePosition(clientX, clientY);
  };

  const handleMove = (clientX, clientY) => {
    if (isDragging) {
      updatePosition(clientX, clientY);
    }
  };

  const handleEnd = () => {
    setIsDragging(false);
    setPosition({ x: 0, y: 0 });
    onMove(0, 0);
  };

  const updatePosition = (clientX, clientY) => {
    if (!joystickRef.current) return;

    const rect = joystickRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    let deltaX = clientX - centerX;
    let deltaY = clientY - centerY;

    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

    if (distance > maxDistance) {
      const angle = Math.atan2(deltaY, deltaX);
      deltaX = Math.cos(angle) * maxDistance;
      deltaY = Math.sin(angle) * maxDistance;
    }

    setPosition({ x: deltaX, y: deltaY });

    // Normalize to -1 to 1 range
    const normalizedX = deltaX / maxDistance;
    const normalizedY = deltaY / maxDistance;

    onMove(normalizedX, normalizedY);
  };

  // Touch events
  const handleTouchStart = (e) => {
    e.preventDefault();
    const touch = e.touches[0];
    handleStart(touch.clientX, touch.clientY);
  };

  const handleTouchMove = (e) => {
    e.preventDefault();
    const touch = e.touches[0];
    handleMove(touch.clientX, touch.clientY);
  };

  const handleTouchEnd = (e) => {
    e.preventDefault();
    handleEnd();
  };

  // Mouse events (for testing on desktop)
  const handleMouseDown = (e) => {
    handleStart(e.clientX, e.clientY);
  };

  const handleMouseMove = (e) => {
    handleMove(e.clientX, e.clientY);
  };

  const handleMouseUp = () => {
    handleEnd();
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging]);

  return (
    <div className="fixed bottom-8 left-8 z-50">
      <div
        ref={joystickRef}
        className="relative bg-gray-800/50 rounded-full border-4 border-purple-500/50 backdrop-blur-sm"
        style={{
          width: joystickSize,
          height: joystickSize,
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
      >
        {/* Directional indicators */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="absolute top-2 text-gray-500 text-xs">↑</div>
          <div className="absolute bottom-2 text-gray-500 text-xs">↓</div>
          <div className="absolute left-2 text-gray-500 text-xs">←</div>
          <div className="absolute right-2 text-gray-500 text-xs">→</div>
        </div>

        {/* Joystick knob */}
        <motion.div
          className="absolute bg-gradient-to-br from-purple-500 to-pink-500 rounded-full shadow-lg"
          style={{
            width: knobSize,
            height: knobSize,
            left: '50%',
            top: '50%',
            marginLeft: -knobSize / 2,
            marginTop: -knobSize / 2,
          }}
          animate={{
            x: position.x,
            y: position.y,
          }}
          transition={{
            type: 'spring',
            stiffness: 300,
            damping: 20,
          }}
        >
          <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-2xl">
            🎮
          </div>
        </motion.div>
      </div>
    </div>
  );
}

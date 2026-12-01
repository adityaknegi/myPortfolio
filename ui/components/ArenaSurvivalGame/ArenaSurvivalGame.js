'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import CharacterSelectScreen from './CharacterSelectScreen';
import ArenaCanvas from './ArenaCanvas';
import VirtualJoystick from './VirtualJoystick';
import Leaderboard from '../MoonMissionGame/Leaderboard';

const GAME_STATES = {
  CHARACTER_SELECT: 'character_select',
  READY: 'ready',
  COUNTDOWN: 'countdown',
  PLAYING: 'playing',
  PAUSED: 'paused',
  GAME_OVER: 'game_over',
};

// Character configurations
const CHARACTERS = {
  HUMAN: {
    id: 'human',
    name: 'Human',
    emoji: '🧑',
    size: 40,
    speed: 5,
    color: '#FFB84D',
  },
  ROCKET: {
    id: 'rocket',
    name: 'Rocket',
    emoji: '🚀',
    size: 45,
    speed: 6,
    color: '#4A9EFF',
  },
  ASTRONAUT: {
    id: 'astronaut',
    name: 'Astronaut',
    emoji: '👨‍🚀',
    size: 42,
    speed: 4.5,
    color: '#FFFFFF',
  },
  ROBOT: {
    id: 'robot',
    name: 'Robot',
    emoji: '🤖',
    size: 38,
    speed: 5.5,
    color: '#9D9D9D',
  },
  ALIEN: {
    id: 'alien',
    name: 'Alien',
    emoji: '👽',
    size: 40,
    speed: 5,
    color: '#7FFF00',
  },
  NINJA: {
    id: 'ninja',
    name: 'Ninja',
    emoji: '🥷',
    size: 36,
    speed: 7,
    color: '#1A1A1A',
  },
  EXPLORER: {
    id: 'explorer',
    name: 'Explorer',
    emoji: '🧑‍🚀',
    size: 40,
    speed: 5,
    color: '#FF6B6B',
  },
  HERO: {
    id: 'hero',
    name: 'Indian Hero',
    emoji: '🦸',
    size: 42,
    speed: 5.5,
    color: '#FF9933',
  },
};

// Item types with their properties
const ITEM_TYPES = {
  // Fruits (positive)
  APPLE: { emoji: '🍎', energy: 1, points: 10, size: 25, color: '#FF0000' },
  BANANA: { emoji: '🍌', energy: 2, points: 20, size: 28, color: '#FFFF00' },
  MANGO: { emoji: '🥭', energy: 3, points: 30, size: 30, color: '#FFA500' },
  WATERMELON: { emoji: '🍉', energy: 5, points: 50, size: 35, color: '#00FF00' },

  // Power-ups
  SHIELD_STAR: { emoji: '⭐', energy: 10, points: 100, size: 32, duration: 15000, color: '#FFD700' },
  MAGNET: { emoji: '🧲', points: 50, size: 28, duration: 10000, color: '#C0C0C0' },
  SLOW_MOTION: { emoji: '⏱️', points: 50, size: 28, duration: 8000, color: '#00FFFF' },
  DOUBLE_SCORE: { emoji: '💎', points: 50, size: 28, duration: 12000, color: '#FF00FF' },

  // Hazards
  ROCK: { emoji: '🪨', energy: -1, size: 30, speed: 2, color: '#808080', destructible: false },
  LARGE_ROCK: { emoji: '🗿', energy: -2, size: 40, speed: 1.5, color: '#696969', destructible: false },
  BOMB: { emoji: '💣', energy: -5, size: 32, speed: 2.5, color: '#FF0000', explosive: true, blastRadius: 80 },
  SNAKE: { emoji: '🐍', energy: -0.5, size: 35, speed: 3, chase: true, color: '#228B22', health: 1, destructible: true },
  DRAIN_ORB: { emoji: '🔮', energy: -0.1, size: 30, speed: 1.5, draining: true, color: '#9932CC', destructible: false },
  ELECTRIC_BALL: { emoji: '⚡', energy: -3, size: 28, speed: 4, erratic: true, color: '#FFFF00', destructible: false },
  ROTATING_SAW: { emoji: '🌀', energy: -4, size: 38, speed: 2, rotating: true, homingSpeed: 0.8, color: '#FF6347', destructible: false },
  LASER_BLADE: { emoji: '⚔️', energy: -3, size: 35, speed: 3, rotating: true, homingSpeed: 1.2, color: '#00CED1', destructible: false },
};

// Difficulty stages - More gradual progression with LOTS of items (2x increase!)
const DIFFICULTY_STAGES = [
  {
    time: 0,
    name: 'Tutorial',
    fruitSpawnRate: 0.85, // 85% fruits
    hazardSpawnRate: 0.10, // 10% hazards
    powerupSpawnRate: 0.05, // 5% powerups
    spawnInterval: 800, // Faster spawning = more items
    itemSpeed: 1.2,
    maxItems: 40, // 2x more items! (was 20)
  },
  {
    time: 45,
    name: 'Easy',
    fruitSpawnRate: 0.75,
    hazardSpawnRate: 0.20,
    powerupSpawnRate: 0.05,
    spawnInterval: 750,
    itemSpeed: 1.4,
    maxItems: 44, // 2x (was 22)
  },
  {
    time: 90,
    name: 'Medium',
    fruitSpawnRate: 0.65,
    hazardSpawnRate: 0.30,
    powerupSpawnRate: 0.05,
    spawnInterval: 700,
    itemSpeed: 1.6,
    maxItems: 50, // 2x (was 25)
  },
  {
    time: 135,
    name: 'Hard',
    fruitSpawnRate: 0.55,
    hazardSpawnRate: 0.40,
    powerupSpawnRate: 0.05,
    spawnInterval: 650,
    itemSpeed: 1.8,
    maxItems: 56, // 2x (was 28)
  },
  {
    time: 180,
    name: 'Expert',
    fruitSpawnRate: 0.45,
    hazardSpawnRate: 0.50,
    powerupSpawnRate: 0.05,
    spawnInterval: 600,
    itemSpeed: 2.0,
    maxItems: 60, // 2x (was 30)
  },
  {
    time: 240,
    name: 'Master',
    fruitSpawnRate: 0.35,
    hazardSpawnRate: 0.60,
    powerupSpawnRate: 0.05,
    spawnInterval: 550,
    itemSpeed: 2.2,
    maxItems: 70, // 2x (was 35)
  },
  {
    time: 300,
    name: 'Insane',
    fruitSpawnRate: 0.25,
    hazardSpawnRate: 0.70,
    powerupSpawnRate: 0.05,
    spawnInterval: 500,
    itemSpeed: 2.5,
    maxItems: 80, // 2x (was 40) - CHAOS MODE!
  },
];

const ARENA_CONFIG = {
  width: 800,
  height: 600,
  wallBounceForce: 15,
  initialEnergy: 100,
  maxEnergy: 150,
  energyDrainPerSecond: 0, // Optional: constant drain
  friction: 0.85,
  acceleration: 1.2,
};

export default function ArenaSurvivalGame() {
  const [gameState, setGameState] = useState(GAME_STATES.CHARACTER_SELECT);
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [playerX, setPlayerX] = useState(ARENA_CONFIG.width / 2);
  const [playerY, setPlayerY] = useState(ARENA_CONFIG.height / 2);
  const [velocityX, setVelocityX] = useState(0);
  const [velocityY, setVelocityY] = useState(0);
  const [energy, setEnergy] = useState(ARENA_CONFIG.initialEnergy);
  const [score, setScore] = useState(0);
  const [survivalTime, setSurvivalTime] = useState(0);
  const [items, setItems] = useState([]);
  const [particles, setParticles] = useState([]);
  const [keysPressed, setKeysPressed] = useState({
    up: false,
    down: false,
    left: false,
    right: false,
  });
  const [powerups, setPowerups] = useState({
    shield: false,
    magnet: false,
    slowMotion: false,
    doubleScore: false,
  });
  const [countdown, setCountdown] = useState(3);
  const [stats, setStats] = useState({
    fruitsCollected: 0,
    hazardsAvoided: 0,
    powerupsCollected: 0,
    maxCombo: 0,
    currentCombo: 0,
  });
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [playerName, setPlayerName] = useState('');
  const [highScore, setHighScore] = useState(0);
  const [joystickPosition, setJoystickPosition] = useState({ x: 0, y: 0 });
  const [playerSize, setPlayerSize] = useState(40); // Dynamic size that grows
  const [mysteryDoors, setMysteryDoors] = useState([]); // Mystery door spawn points
  const [explosions, setExplosions] = useState([]); // Track bomb explosions

  const gameLoopRef = useRef(null);
  const startTimeRef = useRef(null);
  const pausedAtRef = useRef(null);

  // Keep the survival clock from running while paused.
  useEffect(() => {
    if (gameState === GAME_STATES.PAUSED) {
      pausedAtRef.current = Date.now();
    } else if (gameState === GAME_STATES.PLAYING && pausedAtRef.current) {
      startTimeRef.current += Date.now() - pausedAtRef.current;
      pausedAtRef.current = null;
    }
  }, [gameState]);
  const lastSpawnRef = useRef(0);
  const lastGroupSpawnRef = useRef(0);
  const comboTimerRef = useRef(null);
  const powerupTimersRef = useRef({});

  // Get current difficulty stage
  const getCurrentStage = useCallback(() => {
    for (let i = DIFFICULTY_STAGES.length - 1; i >= 0; i--) {
      if (survivalTime >= DIFFICULTY_STAGES[i].time) {
        return DIFFICULTY_STAGES[i];
      }
    }
    return DIFFICULTY_STAGES[0];
  }, [survivalTime]);

  const currentStage = getCurrentStage();

  // Character selection
  const handleCharacterSelect = (characterKey) => {
    setSelectedCharacter(CHARACTERS[characterKey]);
    setGameState(GAME_STATES.READY);
  };

  // Start game
  const startGame = () => {
    setGameState(GAME_STATES.COUNTDOWN);
    setCountdown(3);
  };

  // Countdown effect
  useEffect(() => {
    if (gameState !== GAME_STATES.COUNTDOWN) return;

    if (countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      // Start playing
      setGameState(GAME_STATES.PLAYING);
      startTimeRef.current = Date.now();
    }
  }, [gameState, countdown]);

  // Reset game
  const resetGame = () => {
    setPlayerX(ARENA_CONFIG.width / 2);
    setPlayerY(ARENA_CONFIG.height / 2);
    setVelocityX(0);
    setVelocityY(0);
    setEnergy(ARENA_CONFIG.initialEnergy);
    setScore(0);
    setSurvivalTime(0);
    setItems([]);
    setParticles([]);
    setPlayerSize(40); // Reset to default size
    setMysteryDoors([]);
    setExplosions([]);
    setPowerups({
      shield: false,
      magnet: false,
      slowMotion: false,
      doubleScore: false,
    });
    setStats({
      fruitsCollected: 0,
      hazardsAvoided: 0,
      powerupsCollected: 0,
      maxCombo: 0,
      currentCombo: 0,
    });
    Object.keys(powerupTimersRef.current).forEach(key => {
      clearTimeout(powerupTimersRef.current[key]);
    });
    powerupTimersRef.current = {};
  };

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Space toggles pause in both directions; other keys only matter while playing.
      if (e.code === 'Space' && gameState === GAME_STATES.PAUSED) {
        e.preventDefault();
        setGameState(GAME_STATES.PLAYING);
        return;
      }
      if (gameState !== GAME_STATES.PLAYING) return;

      if (e.code === 'ArrowUp' || e.code === 'KeyW') {
        e.preventDefault();
        setKeysPressed(prev => ({ ...prev, up: true }));
      } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
        e.preventDefault();
        setKeysPressed(prev => ({ ...prev, down: true }));
      } else if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
        e.preventDefault();
        setKeysPressed(prev => ({ ...prev, left: true }));
      } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
        e.preventDefault();
        setKeysPressed(prev => ({ ...prev, right: true }));
      } else if (e.code === 'Space') {
        e.preventDefault();
        setGameState(GAME_STATES.PAUSED);
      }
    };

    const handleKeyUp = (e) => {
      if (e.code === 'ArrowUp' || e.code === 'KeyW') {
        e.preventDefault();
        setKeysPressed(prev => ({ ...prev, up: false }));
      } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
        e.preventDefault();
        setKeysPressed(prev => ({ ...prev, down: false }));
      } else if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
        e.preventDefault();
        setKeysPressed(prev => ({ ...prev, left: false }));
      } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
        e.preventDefault();
        setKeysPressed(prev => ({ ...prev, right: false }));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [gameState]);

  // Virtual joystick handler
  const handleJoystickMove = useCallback((x, y) => {
    setJoystickPosition({ x, y });

    // Convert joystick position to key presses
    const threshold = 0.3;
    setKeysPressed({
      up: y < -threshold,
      down: y > threshold,
      left: x < -threshold,
      right: x > threshold,
    });
  }, []);

  // Spawn items
  const spawnItem = useCallback(() => {
    const stage = currentStage;
    const rand = Math.random();

    let itemType;
    if (rand < stage.fruitSpawnRate) {
      // Spawn fruit
      const fruits = ['APPLE', 'BANANA', 'MANGO', 'WATERMELON'];
      const weights = [0.4, 0.3, 0.2, 0.1];
      const r = Math.random();
      let cumulative = 0;
      for (let i = 0; i < fruits.length; i++) {
        cumulative += weights[i];
        if (r < cumulative) {
          itemType = fruits[i];
          break;
        }
      }
    } else if (rand < stage.fruitSpawnRate + stage.hazardSpawnRate) {
      // Spawn hazard
      const hazards = ['ROCK', 'LARGE_ROCK', 'BOMB', 'SNAKE', 'DRAIN_ORB', 'ELECTRIC_BALL'];
      const weights = survivalTime < 30
        ? [0.5, 0.3, 0.2, 0, 0, 0]  // Early game: only basic hazards
        : survivalTime < 60
        ? [0.3, 0.25, 0.25, 0.1, 0.05, 0.05] // Mid game: introduce snakes
        : [0.2, 0.2, 0.2, 0.15, 0.125, 0.125]; // Late game: all hazards

      const r = Math.random();
      let cumulative = 0;
      for (let i = 0; i < hazards.length; i++) {
        cumulative += weights[i];
        if (r < cumulative) {
          itemType = hazards[i];
          break;
        }
      }
    } else {
      // Spawn powerup
      const powerups = ['SHIELD_STAR', 'MAGNET', 'SLOW_MOTION', 'DOUBLE_SCORE'];
      itemType = powerups[Math.floor(Math.random() * powerups.length)];
    }

    const itemConfig = ITEM_TYPES[itemType];
    const spawnFromSide = Math.random() < 0.1 && survivalTime > 60; // 10% chance from sides after 60s

    const newItem = {
      id: Date.now() + Math.random(),
      type: itemType,
      x: spawnFromSide ? (Math.random() < 0.5 ? -itemConfig.size : ARENA_CONFIG.width + itemConfig.size) : Math.random() * (ARENA_CONFIG.width - itemConfig.size),
      y: spawnFromSide ? Math.random() * ARENA_CONFIG.height : -itemConfig.size,
      vx: spawnFromSide ? (Math.random() - 0.5) * 2 : 0,
      vy: (itemConfig.speed || 2) * stage.itemSpeed * (powerups.slowMotion ? 0.5 : 1),
      collected: false,
      rotation: 0,
      oscillation: Math.random() * Math.PI * 2,
    };

    // Special movement for certain items
    if (itemType === 'ELECTRIC_BALL') {
      newItem.vx = (Math.random() - 0.5) * 3;
      newItem.erraticTimer = 0;
    }

    if (itemType === 'SNAKE') {
      newItem.chasePlayer = true;
      newItem.chaseSpeed = 3;
    }

    setItems(prev => {
      if (prev.length >= stage.maxItems) {
        return prev; // Don't spawn if max items reached
      }
      return [...prev, newItem];
    });
  }, [currentStage, survivalTime, powerups.slowMotion]);

  // Create explosion particles
  const createExplosion = useCallback((x, y, color = '#FF6B00', count = 20) => {
    const newParticles = Array.from({ length: count }, () => ({
      id: Math.random(),
      x,
      y,
      vx: (Math.random() - 0.5) * 10,
      vy: (Math.random() - 0.5) * 10,
      life: 30,
      maxLife: 30,
      size: Math.random() * 4 + 2,
      color,
    }));
    setParticles(prev => [...prev, ...newParticles]);
  }, []);

  // Create collection particles
  const createCollectionEffect = useCallback((x, y, isPositive = true) => {
    const color = isPositive ? '#00FF00' : '#FF0000';
    createExplosion(x, y, color, 10);
  }, [createExplosion]);

  // Activate powerup
  const activatePowerup = useCallback((type) => {
    const duration = ITEM_TYPES[type].duration;

    if (type === 'SHIELD_STAR') {
      setPowerups(prev => ({ ...prev, shield: true }));
      if (powerupTimersRef.current.shield) {
        clearTimeout(powerupTimersRef.current.shield);
      }
      powerupTimersRef.current.shield = setTimeout(() => {
        setPowerups(prev => ({ ...prev, shield: false }));
      }, duration);
    } else if (type === 'MAGNET') {
      setPowerups(prev => ({ ...prev, magnet: true }));
      if (powerupTimersRef.current.magnet) {
        clearTimeout(powerupTimersRef.current.magnet);
      }
      powerupTimersRef.current.magnet = setTimeout(() => {
        setPowerups(prev => ({ ...prev, magnet: false }));
      }, duration);
    } else if (type === 'SLOW_MOTION') {
      setPowerups(prev => ({ ...prev, slowMotion: true }));
      if (powerupTimersRef.current.slowMotion) {
        clearTimeout(powerupTimersRef.current.slowMotion);
      }
      powerupTimersRef.current.slowMotion = setTimeout(() => {
        setPowerups(prev => ({ ...prev, slowMotion: false }));
      }, duration);
    } else if (type === 'DOUBLE_SCORE') {
      setPowerups(prev => ({ ...prev, doubleScore: true }));
      if (powerupTimersRef.current.doubleScore) {
        clearTimeout(powerupTimersRef.current.doubleScore);
      }
      powerupTimersRef.current.doubleScore = setTimeout(() => {
        setPowerups(prev => ({ ...prev, doubleScore: false }));
      }, duration);
    }
  }, []);

  // Increase combo
  const increaseCombo = useCallback(() => {
    setStats(prev => {
      const newCombo = prev.currentCombo + 1;
      return {
        ...prev,
        currentCombo: newCombo,
        maxCombo: Math.max(prev.maxCombo, newCombo),
      };
    });

    // Reset combo timer
    if (comboTimerRef.current) {
      clearTimeout(comboTimerRef.current);
    }
    comboTimerRef.current = setTimeout(() => {
      setStats(prev => ({ ...prev, currentCombo: 0 }));
    }, 3000);
  }, []);

  // Main game loop
  useEffect(() => {
    if (gameState !== GAME_STATES.PLAYING) return;

    const gameLoop = () => {
      // Update survival time
      const elapsed = (Date.now() - startTimeRef.current) / 1000;
      setSurvivalTime(elapsed);

      // Spawn items
      if (Date.now() - lastSpawnRef.current > currentStage.spawnInterval) {
        spawnItem();
        lastSpawnRef.current = Date.now();
      }

      // Update player velocity based on input
      setVelocityX(prev => {
        let newVel = prev;

        if (keysPressed.left || joystickPosition.x < -0.3) {
          newVel -= ARENA_CONFIG.acceleration;
        }
        if (keysPressed.right || joystickPosition.x > 0.3) {
          newVel += ARENA_CONFIG.acceleration;
        }

        // Apply friction
        newVel *= ARENA_CONFIG.friction;

        // Clamp velocity
        const maxSpeed = selectedCharacter.speed;
        return Math.max(-maxSpeed, Math.min(maxSpeed, newVel));
      });

      setVelocityY(prev => {
        let newVel = prev;

        if (keysPressed.up || joystickPosition.y < -0.3) {
          newVel -= ARENA_CONFIG.acceleration;
        }
        if (keysPressed.down || joystickPosition.y > 0.3) {
          newVel += ARENA_CONFIG.acceleration;
        }

        // Apply friction
        newVel *= ARENA_CONFIG.friction;

        // Clamp velocity
        const maxSpeed = selectedCharacter.speed;
        return Math.max(-maxSpeed, Math.min(maxSpeed, newVel));
      });

      // Update player position with wall bouncing
      setPlayerX(prev => {
        let newX = prev + velocityX;
        const radius = selectedCharacter.size / 2;

        // Left wall bounce
        if (newX - radius < 0) {
          newX = radius;
          setVelocityX(-velocityX * 0.5);
          createExplosion(radius, playerY, '#FF0000', 5);
        }
        // Right wall bounce
        if (newX + radius > ARENA_CONFIG.width) {
          newX = ARENA_CONFIG.width - radius;
          setVelocityX(-velocityX * 0.5);
          createExplosion(ARENA_CONFIG.width - radius, playerY, '#FF0000', 5);
        }

        return newX;
      });

      setPlayerY(prev => {
        let newY = prev + velocityY;
        const radius = selectedCharacter.size / 2;

        // Top wall bounce
        if (newY - radius < 0) {
          newY = radius;
          setVelocityY(-velocityY * 0.5);
          createExplosion(playerX, radius, '#FF0000', 5);
        }
        // Bottom wall bounce
        if (newY + radius > ARENA_CONFIG.height) {
          newY = ARENA_CONFIG.height - radius;
          setVelocityY(-velocityY * 0.5);
          createExplosion(playerX, ARENA_CONFIG.height - radius, '#FF0000', 5);
        }

        return newY;
      });

      // Update items
      setItems(prev => prev.map(item => {
        const itemConfig = ITEM_TYPES[item.type];
        let newItem = { ...item };

        // Update position
        if (item.chasePlayer) {
          // Snake chases player
          const dx = playerX - item.x;
          const dy = playerY - item.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist > 0) {
            newItem.vx = (dx / dist) * item.chaseSpeed * (powerups.slowMotion ? 0.5 : 1);
            newItem.vy = (dy / dist) * item.chaseSpeed * (powerups.slowMotion ? 0.5 : 1);
          }
        }

        if (item.type === 'ELECTRIC_BALL') {
          // Erratic movement
          newItem.erraticTimer = (item.erraticTimer || 0) + 1;
          if (newItem.erraticTimer > 30) {
            newItem.vx = (Math.random() - 0.5) * 6;
            newItem.vy = (Math.random() - 0.5) * 6;
            newItem.erraticTimer = 0;
          }
        }

        // Magnet effect
        if (powerups.magnet && itemConfig.energy > 0) {
          const dx = playerX - item.x;
          const dy = playerY - item.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 200 && dist > 0) {
            newItem.vx += (dx / dist) * 0.5;
            newItem.vy += (dy / dist) * 0.5;
          }
        }

        newItem.x += newItem.vx;
        newItem.y += newItem.vy;
        newItem.rotation = (item.rotation || 0) + 0.1;
        newItem.oscillation += 0.05;

        // Check collision with player
        const dx = newItem.x - playerX;
        const dy = newItem.y - playerY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const collisionDistance = (itemConfig.size + selectedCharacter.size) / 2;

        if (distance < collisionDistance && !item.collected) {
          newItem.collected = true;

          // Handle different item types
          if (itemConfig.energy !== undefined) {
            if (itemConfig.energy > 0) {
              // Positive item (fruit)
              setEnergy(e => Math.min(ARENA_CONFIG.maxEnergy, e + itemConfig.energy));
              createCollectionEffect(newItem.x, newItem.y, true);
              setStats(s => ({ ...s, fruitsCollected: s.fruitsCollected + 1 }));
              increaseCombo();

              const points = itemConfig.points * (powerups.doubleScore ? 2 : 1) * (1 + stats.currentCombo * 0.1);
              setScore(sc => sc + Math.floor(points));
            } else {
              // Hazard
              if (!powerups.shield) {
                setEnergy(e => e + itemConfig.energy);
                createCollectionEffect(newItem.x, newItem.y, false);

                if (item.type === 'BOMB') {
                  createExplosion(newItem.x, newItem.y, '#FF6B00', 40);
                }
              } else {
                createCollectionEffect(newItem.x, newItem.y, true);
                setStats(s => ({ ...s, hazardsAvoided: s.hazardsAvoided + 1 }));
              }
            }
          }

          // Power-ups
          if (['SHIELD_STAR', 'MAGNET', 'SLOW_MOTION', 'DOUBLE_SCORE'].includes(item.type)) {
            activatePowerup(item.type);
            createCollectionEffect(newItem.x, newItem.y, true);
            setStats(s => ({ ...s, powerupsCollected: s.powerupsCollected + 1 }));
            if (itemConfig.energy) {
              setEnergy(e => Math.min(ARENA_CONFIG.maxEnergy, e + itemConfig.energy));
            }
            const points = itemConfig.points * (powerups.doubleScore ? 2 : 1);
            setScore(sc => sc + points);
          }
        }

        // Continuous drain from Drain Orb
        if (item.type === 'DRAIN_ORB' && !item.collected && distance < 150) {
          setEnergy(e => e - 0.1);
        }

        return newItem;
      }).filter(item => {
        // Remove collected items and items out of bounds
        if (item.collected) return false;
        if (item.x < -100 || item.x > ARENA_CONFIG.width + 100) return false;
        if (item.y > ARENA_CONFIG.height + 100) return false;
        return true;
      }));

      // Update particles
      setParticles(prev => prev.map(p => ({
        ...p,
        x: p.x + p.vx,
        y: p.y + p.vy,
        vx: p.vx * 0.95,
        vy: p.vy * 0.95 + 0.2,
        life: p.life - 1,
      })).filter(p => p.life > 0));

      // Check energy
      if (energy <= 0) {
        setGameState(GAME_STATES.GAME_OVER);
        return;
      }

      gameLoopRef.current = requestAnimationFrame(gameLoop);
    };

    gameLoopRef.current = requestAnimationFrame(gameLoop);

    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
  }, [
    gameState,
    selectedCharacter,
    playerX,
    playerY,
    velocityX,
    velocityY,
    keysPressed,
    joystickPosition,
    currentStage,
    energy,
    powerups,
    stats.currentCombo,
    spawnItem,
    createExplosion,
    createCollectionEffect,
    activatePowerup,
    increaseCombo,
  ]);

  // Load high score
  useEffect(() => {
    const localHighScore = localStorage.getItem('arena_survival_high_score');
    if (localHighScore) {
      setHighScore(parseInt(localHighScore, 10));
    }
  }, []);

  // Submit score
  const submitScore = async () => {
    // Save locally
    if (score > highScore) {
      localStorage.setItem('arena_survival_high_score', score.toString());
      setHighScore(score);
    }

    if (!isSupabaseConfigured()) {
      alert(`Score saved locally!\n\nScore: ${score}\nSurvival Time: ${survivalTime.toFixed(1)}s\n\nTo enable global leaderboard, set up Supabase.`);
      return;
    }

    if (!playerName.trim()) {
      alert('Please enter your name!');
      return;
    }

    try {
      const { error } = await supabase.from('arena_survival_leaderboard').insert([
        {
          player_name: playerName,
          score: score,
          survival_time: survivalTime,
          fruits_collected: stats.fruitsCollected,
          hazards_avoided: stats.hazardsAvoided,
          powerups_collected: stats.powerupsCollected,
          max_combo: stats.maxCombo,
          character_id: selectedCharacter.id,
          difficulty_reached: currentStage.name,
        },
      ]);

      if (error) throw error;
      alert('Score submitted successfully!');
      setShowLeaderboard(true);
    } catch (error) {
      console.error('Error submitting score:', error);
      alert('Failed to submit score. Please try again.');
    }
  };

  const returnToMenu = () => {
    resetGame();
    setGameState(GAME_STATES.CHARACTER_SELECT);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <AnimatePresence mode="wait">
        {/* Character Selection */}
        {gameState === GAME_STATES.CHARACTER_SELECT && (
          <CharacterSelectScreen
            characters={CHARACTERS}
            onSelect={handleCharacterSelect}
            highScore={highScore}
            onLeaderboard={() => setShowLeaderboard(true)}
          />
        )}

        {/* Ready Screen */}
        {gameState === GAME_STATES.READY && (
          <motion.div
            key="ready"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="text-center"
          >
            <div className="bg-gray-900 p-12 rounded-3xl shadow-2xl border-4 border-purple-500">
              <motion.div
                animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-9xl mb-6"
              >
                {selectedCharacter.emoji}
              </motion.div>
              <h2 className="text-5xl font-bold text-white mb-4">
                {selectedCharacter.name} Selected!
              </h2>
              <p className="text-2xl text-gray-400 mb-8">
                Survive as long as possible!
              </p>
              <button
                onClick={startGame}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-12 py-4 rounded-xl text-2xl font-bold hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg"
              >
                Start Game 🚀
              </button>
              <button
                onClick={returnToMenu}
                className="ml-4 bg-gray-700 text-white px-8 py-4 rounded-xl text-xl font-bold hover:bg-gray-600 transition-all"
              >
                Back
              </button>
            </div>
          </motion.div>
        )}

        {/* Countdown */}
        {gameState === GAME_STATES.COUNTDOWN && (
          <motion.div
            key="countdown"
            className="fixed inset-0 flex items-center justify-center z-50 bg-black/50 backdrop-blur-sm pointer-events-none"
          >
            <AnimatePresence mode="wait">
              {countdown > 0 ? (
                <motion.div
                  key={countdown}
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 2, opacity: 0 }}
                  transition={{ type: 'spring', bounce: 0.5 }}
                  className="text-[200px] font-bold bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent"
                >
                  {countdown}
                </motion.div>
              ) : (
                <motion.div
                  key="go"
                  initial={{ scale: 0 }}
                  animate={{ scale: [1, 1.2, 1] }}
                  className="text-[150px] font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent"
                >
                  GO!
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Playing */}
        {(gameState === GAME_STATES.PLAYING || gameState === GAME_STATES.PAUSED) && (
          <motion.div
            key="playing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative"
          >
            <ArenaCanvas
              playerX={playerX}
              playerY={playerY}
              character={selectedCharacter}
              items={items}
              particles={particles}
              powerups={powerups}
            />

            {/* HUD */}
            <div className="absolute top-4 left-4 right-4 pointer-events-none">
              {/* Energy Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-white font-bold mb-1">
                  <span>Energy</span>
                  <span>{Math.max(0, Math.floor(energy))} / {ARENA_CONFIG.maxEnergy}</span>
                </div>
                <div className="w-full h-8 bg-gray-800 rounded-full overflow-hidden border-2 border-white">
                  <motion.div
                    className={`h-full ${
                      energy > 70 ? 'bg-green-500' :
                      energy > 40 ? 'bg-yellow-500' :
                      'bg-red-500 animate-pulse'
                    }`}
                    style={{ width: `${(energy / ARENA_CONFIG.maxEnergy) * 100}%` }}
                    animate={{ width: `${(energy / ARENA_CONFIG.maxEnergy) * 100}%` }}
                  />
                </div>
              </div>

              {/* Stats */}
              <div className="flex gap-4 flex-wrap">
                <div className="bg-black/70 px-4 py-2 rounded-lg backdrop-blur-sm text-white font-bold">
                  ⏱️ {survivalTime.toFixed(1)}s
                </div>
                <div className="bg-black/70 px-4 py-2 rounded-lg backdrop-blur-sm text-white font-bold">
                  🏆 {score}
                </div>
                <div className="bg-black/70 px-4 py-2 rounded-lg backdrop-blur-sm text-purple-400 font-bold">
                  📊 {currentStage.name}
                </div>
                {stats.currentCombo > 0 && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="bg-gradient-to-r from-yellow-500 to-orange-500 px-4 py-2 rounded-lg text-white font-bold"
                  >
                    🔥 Combo x{stats.currentCombo}
                  </motion.div>
                )}
              </div>

              {/* Active Powerups */}
              <div className="flex gap-2 mt-4">
                {powerups.shield && (
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                    className="bg-yellow-500 px-3 py-1 rounded-lg text-white font-bold"
                  >
                    🛡️ Shield
                  </motion.div>
                )}
                {powerups.magnet && (
                  <div className="bg-gray-400 px-3 py-1 rounded-lg text-white font-bold">
                    🧲 Magnet
                  </div>
                )}
                {powerups.slowMotion && (
                  <div className="bg-cyan-500 px-3 py-1 rounded-lg text-white font-bold">
                    ⏱️ Slow Motion
                  </div>
                )}
                {powerups.doubleScore && (
                  <div className="bg-purple-500 px-3 py-1 rounded-lg text-white font-bold">
                    💎 2x Score
                  </div>
                )}
              </div>
            </div>

            {/* Virtual Joystick for Mobile */}
            <div className="md:hidden">
              <VirtualJoystick onMove={handleJoystickMove} />
            </div>

            {/* Pause Overlay */}
            {gameState === GAME_STATES.PAUSED && (
              <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center">
                <div className="text-center">
                  <h2 className="text-6xl font-bold text-white mb-6">PAUSED</h2>
                  <p className="text-2xl text-gray-400">Press SPACE to resume</p>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* Game Over */}
        {gameState === GAME_STATES.GAME_OVER && (
          <motion.div
            key="gameover"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gray-900 p-12 rounded-3xl shadow-2xl border-4 border-red-500 max-w-2xl"
          >
            <h2 className="text-6xl font-bold text-red-500 mb-6 text-center">
              Game Over
            </h2>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-gray-800 p-4 rounded-xl">
                <div className="text-gray-400 text-sm">Final Score</div>
                <div className="text-4xl font-bold text-white">{score}</div>
              </div>
              <div className="bg-gray-800 p-4 rounded-xl">
                <div className="text-gray-400 text-sm">Survival Time</div>
                <div className="text-4xl font-bold text-white">{survivalTime.toFixed(1)}s</div>
              </div>
              <div className="bg-gray-800 p-4 rounded-xl">
                <div className="text-gray-400 text-sm">Fruits Collected</div>
                <div className="text-2xl font-bold text-green-400">{stats.fruitsCollected}</div>
              </div>
              <div className="bg-gray-800 p-4 rounded-xl">
                <div className="text-gray-400 text-sm">Max Combo</div>
                <div className="text-2xl font-bold text-orange-400">{stats.maxCombo}</div>
              </div>
              <div className="bg-gray-800 p-4 rounded-xl">
                <div className="text-gray-400 text-sm">Powerups</div>
                <div className="text-2xl font-bold text-purple-400">{stats.powerupsCollected}</div>
              </div>
              <div className="bg-gray-800 p-4 rounded-xl">
                <div className="text-gray-400 text-sm">Difficulty Reached</div>
                <div className="text-2xl font-bold text-blue-400">{currentStage.name}</div>
              </div>
            </div>

            {isSupabaseConfigured() && (
              <div className="mb-6">
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border-2 border-gray-700 focus:border-purple-500 outline-none"
                />
              </div>
            )}

            <div className="flex gap-4">
              <button
                onClick={submitScore}
                className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl text-xl font-bold hover:from-purple-700 hover:to-pink-700 transition-all"
              >
                {isSupabaseConfigured() ? 'Submit Score' : 'Save Score'}
              </button>
              <button
                onClick={() => {
                  resetGame();
                  startGame();
                }}
                className="flex-1 bg-green-600 text-white px-8 py-4 rounded-xl text-xl font-bold hover:bg-green-700 transition-all"
              >
                Play Again
              </button>
            </div>
            <button
              onClick={returnToMenu}
              className="w-full mt-4 bg-gray-700 text-white px-8 py-4 rounded-xl text-xl font-bold hover:bg-gray-600 transition-all"
            >
              Main Menu
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Leaderboard Modal */}
      {showLeaderboard && (
        <Leaderboard onClose={() => setShowLeaderboard(false)} tableName="arena_survival_leaderboard" />
      )}
    </div>
  );
}

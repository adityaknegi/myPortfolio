'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import Leaderboard from './Leaderboard';
import GameCanvas from './GameCanvas';
import MenuScreen from './MenuScreen';
import ReadyScreen from './ReadyScreen';
import CountdownScreen from './CountdownScreen';
import HowToPlayModal from './HowToPlayModal';

const GAME_STATES = {
  MENU: 'menu',
  READY: 'ready',
  COUNTDOWN: 'countdown',
  PLAYING: 'playing',
  MOON_LANDING: 'moon_landing',
  RETURNING: 'returning',
  VICTORY: 'victory',
  GAME_OVER: 'game_over',
  PAUSED: 'paused',
};

// Difficulty configurations - Improved for smooth, precise control
const DIFFICULTIES = {
  EASY: {
    name: 'Easy',
    description: 'Relaxed pace, large gaps',
    gravity: 0.25,
    thrust: -0.35, // Continuous small thrust
    gapSize: 280,
    initialSpeed: 1.5,
    speedIncrease: 0.00005, // Very gradual increase
    maxSpeed: 3.5,
    moonDistance: 8000,
    scoreMultiplier: 1,
    difficultyStartDistance: 2000, // Start increasing difficulty after 2000 units
  },
  NORMAL: {
    name: 'Normal',
    description: 'Balanced challenge',
    gravity: 0.3,
    thrust: -0.4,
    gapSize: 220,
    initialSpeed: 2,
    speedIncrease: 0.00015, // More gradual
    maxSpeed: 5,
    moonDistance: 12000,
    scoreMultiplier: 1.5,
    difficultyStartDistance: 1500,
  },
  HARD: {
    name: 'Hard',
    description: 'Fast and intense',
    gravity: 0.35,
    thrust: -0.45,
    gapSize: 180,
    initialSpeed: 2.5,
    speedIncrease: 0.00025, // More gradual
    maxSpeed: 6.5,
    moonDistance: 15000,
    scoreMultiplier: 2,
    difficultyStartDistance: 1000,
  },
  EXPERT: {
    name: 'Expert',
    description: 'For space legends only!',
    gravity: 0.4,
    thrust: -0.5,
    gapSize: 160,
    initialSpeed: 3,
    speedIncrease: 0.0004, // More gradual
    maxSpeed: 8,
    moonDistance: 18000,
    scoreMultiplier: 3,
    difficultyStartDistance: 500,
  },
};

const BASE_CONFIG = {
  maxVelocity: 6, // Reduced for smoother feel
  rocketSize: 40,
  obstacleWidth: 60,
  canvasHeight: 600,
  canvasWidth: 800,
  acceleration: 0.15, // Smooth acceleration
  deceleration: 0.95, // Smooth deceleration
};

export default function MoonMissionGame() {
  const [gameState, setGameState] = useState(GAME_STATES.MENU);
  const [difficulty, setDifficulty] = useState('NORMAL');
  const [score, setScore] = useState(0);
  const [distance, setDistance] = useState(0);
  const [obstaclesAvoided, setObstaclesAvoided] = useState(0);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [playerName, setPlayerName] = useState('');
  const [startTime, setStartTime] = useState(null);
  const [gameSpeed, setGameSpeed] = useState(DIFFICULTIES.NORMAL.initialSpeed);
  const [highScore, setHighScore] = useState(0);
  const [lives, setLives] = useState(10);
  const [isInvulnerable, setIsInvulnerable] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [countdown, setCountdown] = useState(3);
  const [showSettings, setShowSettings] = useState(false);
  const [showHowToPlay, setShowHowToPlay] = useState(false);

  // Get current difficulty config
  const diffConfig = DIFFICULTIES[difficulty];
  const GAME_CONFIG = { ...BASE_CONFIG, ...diffConfig };

  // Game physics state
  const [rocketY, setRocketY] = useState(GAME_CONFIG.canvasHeight / 2);
  const [rocketX, setRocketX] = useState(100);
  const [velocityY, setVelocityY] = useState(0);
  const [velocityX, setVelocityX] = useState(0);
  const [isThrusting, setIsThrusting] = useState(false);
  const [keysPressed, setKeysPressed] = useState({
    up: false,
    down: false,
    left: false,
    right: false
  });
  const [obstacles, setObstacles] = useState([]);
  const [particles, setParticles] = useState([]);
  const [stars, setStars] = useState([]);

  const gameLoopRef = useRef(null);
  const lastObstacleRef = useRef(0);
  const frameCountRef = useRef(0);

  // Initialize stars for parallax background
  useEffect(() => {
    const newStars = Array.from({ length: 100 }, () => ({
      x: Math.random() * GAME_CONFIG.canvasWidth,
      y: Math.random() * GAME_CONFIG.canvasHeight,
      size: Math.random() * 2 + 0.5,
      speed: Math.random() * 0.5 + 0.2,
    }));
    setStars(newStars);
  }, []);

  // Track fullscreen changes (when user presses ESC or F11)
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange); // Safari
    document.addEventListener('mozfullscreenchange', handleFullscreenChange); // Firefox
    document.addEventListener('MSFullscreenChange', handleFullscreenChange); // IE11

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
      document.removeEventListener('mozfullscreenchange', handleFullscreenChange);
      document.removeEventListener('MSFullscreenChange', handleFullscreenChange);
    };
  }, []);

  // Fetch high score on mount
  useEffect(() => {
    fetchHighScore();
  }, []);

  // Without Supabase there is no submit button, so persist the local high
  // score as soon as a run ends (the end screens say "Score saved locally").
  useEffect(() => {
    if (gameState !== GAME_STATES.VICTORY && gameState !== GAME_STATES.GAME_OVER) return;
    if (isSupabaseConfigured()) return;
    const stored = parseInt(localStorage.getItem('moon_mission_high_score') || '0', 10);
    if (score > stored) {
      localStorage.setItem('moon_mission_high_score', score.toString());
      setHighScore(score);
    }
  }, [gameState]);

  const fetchHighScore = async () => {
    if (!isSupabaseConfigured()) {
      // Leaderboard disabled - use local storage for high score
      const localHighScore = localStorage.getItem('moon_mission_high_score');
      if (localHighScore) {
        setHighScore(parseInt(localHighScore, 10));
      }
      return;
    }

    try {
      const { data, error } = await supabase
        .from('moon_mission_scores')
        .select('score')
        .order('score', { ascending: false })
        .limit(1);

      if (data && data.length > 0) {
        setHighScore(data[0].score);
      }
    } catch (error) {
      console.error('Error fetching high score:', error);
    }
  };

  const startGame = () => {
    // Initialize game but go to READY state first
    setScore(0);
    setDistance(0);
    setObstaclesAvoided(0);
    setRocketY(GAME_CONFIG.canvasHeight / 2);
    setVelocityY(0);
    setObstacles([]);
    setParticles([]);
    setGameSpeed(GAME_CONFIG.initialSpeed);
    setLives(10);
    setIsInvulnerable(false);
    lastObstacleRef.current = 0;
    frameCountRef.current = 0;
    setGameState(GAME_STATES.READY);
  };

  const handleReady = () => {
    // Start countdown
    setCountdown(3);
    setGameState(GAME_STATES.COUNTDOWN);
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
      // Countdown finished, start game
      setStartTime(Date.now());
      setGameState(GAME_STATES.PLAYING);
    }
  }, [gameState, countdown]);

  const respawnRocket = () => {
    setRocketY(GAME_CONFIG.canvasHeight / 2);
    setRocketX(100);
    setVelocityY(0);
    setVelocityX(0);
    setObstacles([]);
    setIsInvulnerable(true);

    // Remove invulnerability after 2 seconds
    setTimeout(() => {
      setIsInvulnerable(false);
    }, 2000);
  };

  const toggleFullscreen = async () => {
    const element = document.documentElement; // Get the root element

    if (!document.fullscreenElement) {
      // Enter fullscreen
      try {
        if (element.requestFullscreen) {
          await element.requestFullscreen();
        } else if (element.webkitRequestFullscreen) { // Safari
          await element.webkitRequestFullscreen();
        } else if (element.msRequestFullscreen) { // IE11
          await element.msRequestFullscreen();
        }
        setIsFullscreen(true);
      } catch (err) {
        console.error('Error attempting to enable fullscreen:', err);
        alert('Fullscreen not supported on this browser');
      }
    } else {
      // Exit fullscreen
      try {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        } else if (document.webkitExitFullscreen) { // Safari
          await document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) { // IE11
          await document.msExitFullscreen();
        }
        setIsFullscreen(false);
      } catch (err) {
        console.error('Error attempting to exit fullscreen:', err);
      }
    }
  };

  const returnToMenu = () => {
    setGameState(GAME_STATES.MENU);
    setShowLeaderboard(false);
  };

  const submitScore = async () => {
    if (!isSupabaseConfigured()) {
      // Leaderboard disabled - save to local storage only
      const localHighScore = localStorage.getItem('moon_mission_high_score');
      if (!localHighScore || score > parseInt(localHighScore, 10)) {
        localStorage.setItem('moon_mission_high_score', score.toString());
        setHighScore(score);
      }
      alert(`Score saved locally! Your score: ${score}\n\nTo enable global leaderboard, set up Supabase database.\nSee MOON_MISSION_SETUP.md for instructions.`);
      return;
    }

    if (!playerName.trim()) {
      alert('Please enter your name!');
      return;
    }

    const timeTaken = Math.floor((Date.now() - startTime) / 1000);
    const missionCompleted = gameState === GAME_STATES.VICTORY;

    try {
      const { error } = await supabase.from('moon_mission_scores').insert([
        {
          player_name: playerName,
          score: score,
          distance: Math.floor(distance),
          obstacles_avoided: obstaclesAvoided,
          mission_completed: missionCompleted,
          time_taken: timeTaken,
        },
      ]);

      if (error) throw error;

      setShowLeaderboard(true);
      fetchHighScore();
    } catch (error) {
      console.error('Error submitting score:', error);
      alert('Failed to submit score. Please try again.');
    }
  };

  // Handle thrust input
  const handleThrustStart = useCallback(() => {
    if (gameState === GAME_STATES.PLAYING || gameState === GAME_STATES.RETURNING) {
      setIsThrusting(true);
    }
  }, [gameState]);

  const handleThrustEnd = useCallback(() => {
    setIsThrusting(false);
  }, []);

  // Keyboard controls - 4-directional
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (gameState !== GAME_STATES.PLAYING && gameState !== GAME_STATES.RETURNING) return;

      if (e.code === 'ArrowUp') {
        e.preventDefault();
        setKeysPressed(prev => ({ ...prev, up: true }));
      } else if (e.code === 'ArrowDown') {
        e.preventDefault();
        setKeysPressed(prev => ({ ...prev, down: true }));
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        setKeysPressed(prev => ({ ...prev, left: true }));
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        setKeysPressed(prev => ({ ...prev, right: true }));
      } else if (e.code === 'Space') {
        e.preventDefault();
        handleThrustStart();
      }
    };

    const handleKeyUp = (e) => {
      if (e.code === 'ArrowUp') {
        e.preventDefault();
        setKeysPressed(prev => ({ ...prev, up: false }));
      } else if (e.code === 'ArrowDown') {
        e.preventDefault();
        setKeysPressed(prev => ({ ...prev, down: false }));
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        setKeysPressed(prev => ({ ...prev, left: false }));
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        setKeysPressed(prev => ({ ...prev, right: false }));
      } else if (e.code === 'Space') {
        e.preventDefault();
        handleThrustEnd();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [gameState, handleThrustStart, handleThrustEnd]);

  // Generate obstacles procedurally
  const generateObstacle = useCallback((isReturn = false) => {
    // Use difficulty-specific gap size with some randomization
    const gapVariation = 40;
    const gapSize = GAME_CONFIG.gapSize + (Math.random() - 0.5) * gapVariation;
    const gapPosition = Math.random() * (GAME_CONFIG.canvasHeight - gapSize - 100) + 50;

    const obstacleType = Math.random();
    let type = 'asteroid';

    if (obstacleType < 0.2) type = 'satellite';
    else if (obstacleType < 0.4) type = 'meteor';
    else if (obstacleType < 0.5) type = 'lightning';

    // Different patterns for return journey
    if (isReturn) {
      if (obstacleType < 0.3) type = 'debris';
      else if (obstacleType < 0.5) type = 'comet';
    }

    return {
      id: Date.now() + Math.random(),
      x: GAME_CONFIG.canvasWidth,
      gapY: gapPosition,
      gapSize: gapSize,
      type: type,
      passed: false,
      oscillation: Math.random() * Math.PI * 2, // For moving obstacles
      oscillationSpeed: 0.02 + Math.random() * 0.03,
    };
  }, [GAME_CONFIG]);

  // Main game loop
  useEffect(() => {
    if (gameState !== GAME_STATES.PLAYING && gameState !== GAME_STATES.RETURNING) {
      return;
    }

    const gameLoop = () => {
      frameCountRef.current++;

      // Update rocket physics - 4-directional keyboard control
      setVelocityY((prev) => {
        let newVelocity = prev;

        // Apply gravity
        newVelocity += GAME_CONFIG.gravity;

        // Apply vertical thrust based on arrow keys
        if (keysPressed.up) {
          newVelocity += GAME_CONFIG.thrust * 3; // Stronger thrust for keyboard
        }
        if (keysPressed.down) {
          newVelocity += GAME_CONFIG.gravity * 2; // Fall faster when down is pressed
        }

        // Apply continuous thrust when holding spacebar/mouse
        if (isThrusting) {
          newVelocity += GAME_CONFIG.thrust;
        }

        // Apply smooth deceleration when not thrusting (air resistance)
        if (!isThrusting && !keysPressed.up && !keysPressed.down && Math.abs(newVelocity) > 0.1) {
          newVelocity *= GAME_CONFIG.deceleration;
        }

        // Clamp velocity for smooth feel
        return Math.max(-GAME_CONFIG.maxVelocity, Math.min(GAME_CONFIG.maxVelocity, newVelocity));
      });

      // Update horizontal velocity
      setVelocityX((prev) => {
        let newVelocity = prev;

        // Apply horizontal thrust based on arrow keys
        if (keysPressed.left) {
          newVelocity -= 0.8;
        }
        if (keysPressed.right) {
          newVelocity += 0.8;
        }

        // Apply air resistance horizontally
        if (!keysPressed.left && !keysPressed.right && Math.abs(newVelocity) > 0.1) {
          newVelocity *= 0.9;
        }

        // Clamp horizontal velocity
        return Math.max(-4, Math.min(4, newVelocity));
      });

      setRocketY((prev) => {
        const newY = prev + velocityY;

        // Check vertical bounds collision
        if (!isInvulnerable && (newY <= 0 || newY >= GAME_CONFIG.canvasHeight - GAME_CONFIG.rocketSize)) {
          createExplosion(rocketX + GAME_CONFIG.rocketSize / 2, prev + GAME_CONFIG.rocketSize / 2);
          setLives((l) => {
            const newLives = l - 1;
            if (newLives <= 0) {
              setGameState(GAME_STATES.GAME_OVER);
            } else {
              respawnRocket();
            }
            return newLives;
          });
          return prev;
        }
        return newY;
      });

      setRocketX((prev) => {
        const newX = prev + velocityX;

        // Check horizontal bounds
        if (newX < 50) return 50; // Min X position
        if (newX > GAME_CONFIG.canvasWidth - 150) return GAME_CONFIG.canvasWidth - 150; // Max X position

        return newX;
      });

      // Update distance and speed
      setDistance((prev) => {
        const newDistance = prev + gameSpeed;

        // Check if reached the moon
        if (gameState === GAME_STATES.PLAYING && newDistance >= GAME_CONFIG.moonDistance) {
          setGameState(GAME_STATES.MOON_LANDING);
          setTimeout(() => {
            setGameState(GAME_STATES.RETURNING);
            setDistance(GAME_CONFIG.moonDistance);
          }, 3000);
        }

        // Check if returned to Earth
        if (gameState === GAME_STATES.RETURNING && newDistance <= 0) {
          setGameState(GAME_STATES.VICTORY);
        }

        return gameState === GAME_STATES.RETURNING ? newDistance - gameSpeed : newDistance;
      });

      // Only increase speed after reaching difficulty start distance
      if (distance > GAME_CONFIG.difficultyStartDistance) {
        setGameSpeed((prev) =>
          Math.min(GAME_CONFIG.maxSpeed, prev + GAME_CONFIG.speedIncrease)
        );
      }

      // Generate obstacles with more spacing
      // Increased from 120 to 200 for more breathing room between obstacles
      if (frameCountRef.current - lastObstacleRef.current > 200 / gameSpeed) {
        setObstacles((prev) => [...prev, generateObstacle(gameState === GAME_STATES.RETURNING)]);
        lastObstacleRef.current = frameCountRef.current;
      }

      // Update obstacles
      setObstacles((prev) =>
        prev
          .map((obstacle) => {
            const newX = obstacle.x - gameSpeed;
            const oscillationOffset = Math.sin(obstacle.oscillation) * 30;

            return {
              ...obstacle,
              x: newX,
              oscillation: obstacle.oscillation + obstacle.oscillationSpeed,
              gapY: obstacle.gapY + (obstacle.type === 'satellite' || obstacle.type === 'meteor' ? oscillationOffset * 0.02 : 0),
            };
          })
          .filter((obstacle) => obstacle.x > -GAME_CONFIG.obstacleWidth)
      );

      // Check collisions and scoring
      setObstacles((prev) => {
        return prev.map((obstacle) => {
          const rocketLeft = rocketX;
          const rocketRight = rocketX + GAME_CONFIG.rocketSize;
          const obstacleRight = obstacle.x + GAME_CONFIG.obstacleWidth;

          // Check if rocket is in obstacle's x range
          if (!isInvulnerable && rocketRight > obstacle.x && rocketLeft < obstacleRight) {
            // Check if rocket is outside the gap
            if (rocketY < obstacle.gapY || rocketY + GAME_CONFIG.rocketSize > obstacle.gapY + obstacle.gapSize) {
              if (!obstacle.collided) {
                createExplosion(rocketX + GAME_CONFIG.rocketSize / 2, rocketY + GAME_CONFIG.rocketSize / 2);
                setLives((l) => {
                  const newLives = l - 1;
                  if (newLives <= 0) {
                    setGameState(GAME_STATES.GAME_OVER);
                  } else {
                    respawnRocket();
                  }
                  return newLives;
                });
                return { ...obstacle, collided: true };
              }
            }
          }

          // Score for passing obstacle
          if (!obstacle.passed && obstacle.x + GAME_CONFIG.obstacleWidth < rocketX) {
            const points = Math.floor(10 * GAME_CONFIG.scoreMultiplier);
            setScore((s) => s + points);
            setObstaclesAvoided((o) => o + 1);
            return { ...obstacle, passed: true };
          }

          return obstacle;
        });
      });

      // Update particles
      setParticles((prev) =>
        prev
          .map((particle) => ({
            ...particle,
            x: particle.x + particle.vx,
            y: particle.y + particle.vy,
            life: particle.life - 1,
            vy: particle.vy + 0.2, // Gravity for particles
          }))
          .filter((particle) => particle.life > 0)
      );

      // Create thrust particles
      if (isThrusting && frameCountRef.current % 3 === 0) {
        createThrustParticles();
      }

      // Update stars parallax
      setStars((prev) =>
        prev.map((star) => ({
          ...star,
          x: star.x - star.speed * gameSpeed * 0.3,
          x: star.x < 0 ? GAME_CONFIG.canvasWidth : star.x - star.speed * gameSpeed * 0.3,
        }))
      );

      gameLoopRef.current = requestAnimationFrame(gameLoop);
    };

    gameLoopRef.current = requestAnimationFrame(gameLoop);

    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
  }, [gameState, velocityY, velocityX, isThrusting, keysPressed, gameSpeed, rocketY, rocketX, distance, generateObstacle]);

  const createExplosion = (x, y) => {
    const newParticles = Array.from({ length: 20 }, () => ({
      x,
      y,
      vx: (Math.random() - 0.5) * 8,
      vy: (Math.random() - 0.5) * 8,
      life: 40,
      color: `hsl(${Math.random() * 60 + 10}, 100%, 50%)`, // Orange to red
      size: Math.random() * 4 + 2,
    }));
    setParticles((prev) => [...prev, ...newParticles]);
  };

  const createThrustParticles = () => {
    const newParticles = Array.from({ length: 3 }, () => ({
      x: rocketX,
      y: rocketY + GAME_CONFIG.rocketSize - 5,
      vx: (Math.random() - 0.5) * 2 - 3,
      vy: (Math.random() - 0.5) * 2,
      life: 20,
      color: `hsl(${Math.random() * 40 + 20}, 100%, 60%)`, // Yellow to orange
      size: Math.random() * 3 + 1,
    }));
    setParticles((prev) => [...prev, ...newParticles]);
  };

  return (
    <div className="relative w-full min-h-screen bg-gray-900 flex items-center justify-center overflow-hidden">
      {/* Background stars */}
      <div className="absolute inset-0 overflow-hidden">
        {stars.map((star, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              left: `${star.x}px`,
              top: `${star.y}px`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: 0.6,
            }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {gameState === GAME_STATES.MENU && (
          <MenuScreen
            difficulty={difficulty}
            setDifficulty={setDifficulty}
            DIFFICULTIES={DIFFICULTIES}
            onPlay={startGame}
            onLeaderboard={() => setShowLeaderboard(true)}
            onHowToPlay={() => setShowHowToPlay(true)}
            highScore={highScore}
            isSupabaseConfigured={isSupabaseConfigured}
          />
        )}

        {gameState === GAME_STATES.READY && (
          <ReadyScreen
            rocketY={rocketY}
            obstacles={obstacles}
            particles={particles}
            distance={distance}
            moonDistance={GAME_CONFIG.moonDistance}
            isReturning={false}
            isInvulnerable={false}
            onStart={handleReady}
          />
        )}

        {gameState === GAME_STATES.COUNTDOWN && (
          <CountdownScreen
            rocketY={rocketY}
            obstacles={obstacles}
            particles={particles}
            distance={distance}
            moonDistance={GAME_CONFIG.moonDistance}
            isReturning={false}
            isInvulnerable={false}
            countdown={countdown}
          />
        )}

        {(gameState === GAME_STATES.PLAYING || gameState === GAME_STATES.RETURNING) && (
          <motion.div
            key="game"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative"
          >
            <GameCanvas
              rocketY={rocketY}
              rocketX={rocketX}
              obstacles={obstacles}
              particles={particles}
              distance={distance}
              moonDistance={GAME_CONFIG.moonDistance}
              isReturning={gameState === GAME_STATES.RETURNING}
              isInvulnerable={isInvulnerable}
              onThrustStart={handleThrustStart}
              onThrustEnd={handleThrustEnd}
            />

            {/* Game HUD */}
            <div className="absolute top-4 left-4 right-4 flex justify-between text-white text-xl font-semibold flex-wrap gap-2 pointer-events-none">
              <div className="bg-black/50 px-4 py-2 rounded-lg backdrop-blur-sm">
                Score: {score}
              </div>
              <div className="bg-black/50 px-4 py-2 rounded-lg backdrop-blur-sm">
                Distance: {Math.floor(distance)} / {GAME_CONFIG.moonDistance}
              </div>
              <div className="bg-black/50 px-4 py-2 rounded-lg backdrop-blur-sm">
                Avoided: {obstaclesAvoided}
              </div>
              <div className={`px-4 py-2 rounded-lg backdrop-blur-sm ${lives <= 3 ? 'bg-red-500/70 animate-pulse' : 'bg-black/50'}`}>
                ❤️ Lives: {lives}
              </div>
            </div>

            {/* Invulnerability indicator */}
            {isInvulnerable && (
              <div className="absolute top-24 left-1/2 transform -translate-x-1/2 pointer-events-none">
                <div className="bg-blue-500/80 px-6 py-3 rounded-lg backdrop-blur-sm text-white text-lg font-semibold animate-pulse">
                  🛡️ Invulnerable
                </div>
              </div>
            )}

            {/* Mission status */}
            <div className="absolute top-20 left-1/2 transform -translate-x-1/2 pointer-events-none">
              <div className="bg-black/60 px-6 py-3 rounded-lg backdrop-blur-sm text-white text-lg font-semibold">
                {gameState === GAME_STATES.PLAYING ? '🚀 Journey to Moon' : '🌍 Returning to Earth'}
              </div>
            </div>

            {/* Fullscreen button */}
            <button
              onClick={toggleFullscreen}
              className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white px-4 py-2 rounded-lg backdrop-blur-sm transition-all"
              title={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            >
              {isFullscreen ? '🗗' : '⛶'}
            </button>
          </motion.div>
        )}

        {gameState === GAME_STATES.MOON_LANDING && (
          <motion.div
            key="landing"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.2, opacity: 0 }}
            className="relative z-10 text-center space-y-6 p-8"
          >
            <div className="text-8xl mb-4">🌕</div>
            <h2 className="text-5xl font-bold text-white">Moon Reached!</h2>
            <p className="text-2xl text-gray-300">Collecting Moon Crystal...</p>
            <p className="text-xl text-blue-400">Preparing for return journey...</p>
          </motion.div>
        )}

        {gameState === GAME_STATES.VICTORY && (
          <motion.div
            key="victory"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative z-10 text-center space-y-6 p-8 bg-gray-800/90 backdrop-blur-sm rounded-2xl max-w-md"
          >
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-4xl font-bold text-green-400">Mission Complete!</h2>
            <div className="text-sm text-purple-400 mb-2">
              Difficulty: {DIFFICULTIES[difficulty].name} ({DIFFICULTIES[difficulty].scoreMultiplier}x)
            </div>
            <div className="space-y-3 text-xl text-white">
              <p>Final Score: <span className="text-yellow-400 font-bold">{score}</span></p>
              <p>Distance Traveled: {Math.floor(distance * 2)} km</p>
              <p>Obstacles Avoided: {obstaclesAvoided}</p>
              <p>Lives Remaining: <span className="text-green-400">❤️ {lives}</span></p>
              <p>Time: {Math.floor((Date.now() - startTime) / 1000)}s</p>
            </div>

            {!showLeaderboard && isSupabaseConfigured() && (
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white border-2 border-gray-600 focus:border-blue-500 outline-none"
                  maxLength={50}
                />
                <button
                  onClick={submitScore}
                  className="w-full bg-gradient-to-r from-green-500 to-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-green-600 hover:to-blue-700 transition-all"
                >
                  Submit Score
                </button>
              </div>
            )}

            {!isSupabaseConfigured() && (
              <div className="text-center text-yellow-400 text-sm p-4 bg-yellow-900/20 rounded-lg border border-yellow-700/30">
                <p>✅ Score saved locally!</p>
                <p className="text-xs mt-1 text-gray-400">Set up Supabase for global leaderboard</p>
              </div>
            )}

            <button
              onClick={returnToMenu}
              className="w-full bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-all"
            >
              Return to Menu
            </button>
          </motion.div>
        )}

        {gameState === GAME_STATES.GAME_OVER && (
          <motion.div
            key="gameover"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative z-10 text-center space-y-6 p-8 bg-gray-800/90 backdrop-blur-sm rounded-2xl max-w-md"
          >
            <div className="text-6xl mb-4">💥</div>
            <h2 className="text-4xl font-bold text-red-400">Mission Failed!</h2>
            <div className="text-sm text-purple-400 mb-2">
              Difficulty: {DIFFICULTIES[difficulty].name} ({DIFFICULTIES[difficulty].scoreMultiplier}x)
            </div>
            <div className="text-sm text-red-400 mb-3">
              💀 Ran out of lives!
            </div>
            <div className="space-y-3 text-xl text-white">
              <p>Score: <span className="text-yellow-400 font-bold">{score}</span></p>
              <p>Distance: {Math.floor(distance)} km</p>
              <p>Obstacles Avoided: {obstaclesAvoided}</p>
            </div>

            {!showLeaderboard && score > 0 && isSupabaseConfigured() && (
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white border-2 border-gray-600 focus:border-blue-500 outline-none"
                  maxLength={50}
                />
                <button
                  onClick={submitScore}
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all"
                >
                  Submit Score
                </button>
              </div>
            )}

            {score > 0 && !isSupabaseConfigured() && (
              <div className="text-center text-yellow-400 text-sm p-4 bg-yellow-900/20 rounded-lg border border-yellow-700/30">
                <p>✅ Score saved locally!</p>
                <p className="text-xs mt-1 text-gray-400">Set up Supabase for global leaderboard</p>
              </div>
            )}

            <div className="space-y-3">
              <button
                onClick={startGame}
                className="w-full bg-gradient-to-r from-green-500 to-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-green-600 hover:to-blue-700 transition-all"
              >
                Try Again
              </button>
              <button
                onClick={returnToMenu}
                className="w-full bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-all"
              >
                Return to Menu
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Leaderboard Modal */}
      {showLeaderboard && (
        <Leaderboard onClose={() => setShowLeaderboard(false)} />
      )}

      {/* How to Play Modal */}
      {showHowToPlay && (
        <HowToPlayModal onClose={() => setShowHowToPlay(false)} />
      )}
    </div>
  );
}

'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Trophy, Zap, Target, Brain, Sparkles } from 'lucide-react'

type Difficulty = 'easy' | 'intermediate' | 'difficult' | 'hard' | 'expert'

interface GameConfig {
  gridSize: number
  speed: number
  obstacles: number
  powerUps: number
  timeLimit: number
}

const difficultyConfigs: Record<Difficulty, GameConfig> = {
  easy: { gridSize: 8, speed: 600, obstacles: 5, powerUps: 5, timeLimit: 90 },
  intermediate: { gridSize: 10, speed: 450, obstacles: 10, powerUps: 4, timeLimit: 75 },
  difficult: { gridSize: 12, speed: 350, obstacles: 15, powerUps: 3, timeLimit: 60 },
  hard: { gridSize: 14, speed: 250, obstacles: 20, powerUps: 2, timeLimit: 45 },
  expert: { gridSize: 16, speed: 150, obstacles: 30, powerUps: 1, timeLimit: 30 },
}

interface Position {
  x: number
  y: number
}

interface NeuralGameProps {
  onBack: () => void
}

export default function NeuralGame({ onBack }: NeuralGameProps) {
  const [difficulty, setDifficulty] = useState<Difficulty | null>(null)
  const [gameStarted, setGameStarted] = useState(false)
  const [gameOver, setGameOver] = useState(false)
  const [won, setWon] = useState(false)
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(0)
  const [highScores, setHighScores] = useState<Record<Difficulty, number>>({
    easy: 0,
    intermediate: 0,
    difficult: 0,
    hard: 0,
    expert: 0,
  })

  const [playerPos, setPlayerPos] = useState<Position>({ x: 0, y: 0 })
  const [targetPos, setTargetPos] = useState<Position>({ x: 7, y: 7 })
  const [obstacles, setObstacles] = useState<Position[]>([])
  const [powerUps, setPowerUps] = useState<Position[]>([])
  const [collectedPowerUps, setCollectedPowerUps] = useState(0)

  // Load high scores from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('neuralGameHighScores')
    if (saved) {
      setHighScores(JSON.parse(saved))
    }
  }, [])

  const initializeGame = useCallback((diff: Difficulty) => {
    const config = difficultyConfigs[diff]
    const gridSize = config.gridSize

    setPlayerPos({ x: 0, y: 0 })
    setTargetPos({ x: gridSize - 1, y: gridSize - 1 })

    // Generate random obstacles
    const newObstacles: Position[] = []
    while (newObstacles.length < config.obstacles) {
      const pos = {
        x: Math.floor(Math.random() * gridSize),
        y: Math.floor(Math.random() * gridSize),
      }
      // Don't place obstacles on start or end positions
      if (
        (pos.x !== 0 || pos.y !== 0) &&
        (pos.x !== gridSize - 1 || pos.y !== gridSize - 1) &&
        !newObstacles.some((o) => o.x === pos.x && o.y === pos.y)
      ) {
        newObstacles.push(pos)
      }
    }
    setObstacles(newObstacles)

    // Generate power-ups
    const newPowerUps: Position[] = []
    while (newPowerUps.length < config.powerUps) {
      const pos = {
        x: Math.floor(Math.random() * gridSize),
        y: Math.floor(Math.random() * gridSize),
      }
      if (
        (pos.x !== 0 || pos.y !== 0) &&
        (pos.x !== gridSize - 1 || pos.y !== gridSize - 1) &&
        !newObstacles.some((o) => o.x === pos.x && o.y === pos.y) &&
        !newPowerUps.some((p) => p.x === pos.x && p.y === pos.y)
      ) {
        newPowerUps.push(pos)
      }
    }
    setPowerUps(newPowerUps)

    setScore(0)
    setCollectedPowerUps(0)
    setTimeLeft(config.timeLimit)
    setGameOver(false)
    setWon(false)
    setGameStarted(true)
  }, [])

  // Timer
  useEffect(() => {
    if (!gameStarted || gameOver) return

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setGameOver(true)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [gameStarted, gameOver])

  // Keyboard controls
  useEffect(() => {
    if (!gameStarted || gameOver || !difficulty) return

    const config = difficultyConfigs[difficulty]
    const gridSize = config.gridSize

    const handleKeyPress = (e: KeyboardEvent) => {
      let newPos = { ...playerPos }

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          newPos.y = Math.max(0, newPos.y - 1)
          break
        case 'ArrowDown':
        case 's':
        case 'S':
          newPos.y = Math.min(gridSize - 1, newPos.y + 1)
          break
        case 'ArrowLeft':
        case 'a':
        case 'A':
          newPos.x = Math.max(0, newPos.x - 1)
          break
        case 'ArrowRight':
        case 'd':
        case 'D':
          newPos.x = Math.min(gridSize - 1, newPos.x + 1)
          break
        default:
          return
      }

      // Check collision with obstacles
      if (obstacles.some((o) => o.x === newPos.x && o.y === newPos.y)) {
        setScore((prev) => Math.max(0, prev - 10))
        return
      }

      // Check power-up collection
      const powerUpIndex = powerUps.findIndex((p) => p.x === newPos.x && p.y === newPos.y)
      if (powerUpIndex !== -1) {
        setPowerUps((prev) => prev.filter((_, i) => i !== powerUpIndex))
        setScore((prev) => prev + 50)
        setCollectedPowerUps((prev) => prev + 1)
      }

      setPlayerPos(newPos)
      setScore((prev) => prev + 1)

      // Check win condition
      if (newPos.x === targetPos.x && newPos.y === targetPos.y) {
        const finalScore = score + timeLeft * 10 + collectedPowerUps * 50
        setScore(finalScore)
        setWon(true)
        setGameOver(true)

        // Update high score
        if (finalScore > highScores[difficulty]) {
          const newHighScores = { ...highScores, [difficulty]: finalScore }
          setHighScores(newHighScores)
          localStorage.setItem('neuralGameHighScores', JSON.stringify(newHighScores))
        }
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [gameStarted, gameOver, playerPos, obstacles, powerUps, targetPos, difficulty, score, timeLeft, collectedPowerUps, highScores])

  if (!difficulty) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen py-20 px-6 relative"
      >
        <motion.button
          onClick={onBack}
          className="fixed top-8 left-8 z-50 px-6 py-3 glass-effect rounded-full font-semibold hover:bg-white/10"
          whileHover={{ scale: 1.05, x: -5 }}
          whileTap={{ scale: 0.95 }}
        >
          ← Back to Menu
        </motion.button>

        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 via-purple-500 to-pink-600">
              Neural Pathway Game
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Navigate through the neural network to reach the target. Avoid obstacles, collect power-ups!
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(Object.keys(difficultyConfigs) as Difficulty[]).map((diff, index) => {
              const icons = [Sparkles, Zap, Target, Brain, Trophy]
              const Icon = icons[index]
              const gradients = [
                'from-green-400 to-emerald-600',
                'from-blue-400 to-cyan-600',
                'from-yellow-400 to-orange-600',
                'from-red-400 to-rose-600',
                'from-purple-400 to-fuchsia-600',
              ]

              return (
                <motion.button
                  key={diff}
                  onClick={() => {
                    setDifficulty(diff)
                    initializeGame(diff)
                  }}
                  className={`glass-effect rounded-xl p-8 hover:shadow-2xl transition-all group relative overflow-hidden`}
                  initial={{ opacity: 0, y: 50, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${gradients[index]} opacity-0 group-hover:opacity-10 transition-opacity`} />

                  <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${gradients[index]} flex items-center justify-center mx-auto mb-4`}>
                    <Icon className="text-white" size={32} />
                  </div>

                  <h3 className="text-2xl font-display font-bold capitalize mb-2">{diff}</h3>

                  <div className="text-sm text-gray-400 space-y-1 mb-4">
                    <p>Grid: {difficultyConfigs[diff].gridSize}x{difficultyConfigs[diff].gridSize}</p>
                    <p>Obstacles: {difficultyConfigs[diff].obstacles}</p>
                    <p>Time: {difficultyConfigs[diff].timeLimit}s</p>
                  </div>

                  {highScores[diff] > 0 && (
                    <div className={`text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r ${gradients[index]}`}>
                      Best: {highScores[diff]}
                    </div>
                  )}
                </motion.button>
              )
            })}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-12 glass-effect rounded-xl p-6"
          >
            <h3 className="text-xl font-bold mb-4">How to Play</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-300">
              <div>
                <p className="font-semibold text-amber-400 mb-2">Controls:</p>
                <p>• Arrow Keys or WASD to move</p>
                <p>• Navigate from start (top-left) to target (bottom-right)</p>
              </div>
              <div>
                <p className="font-semibold text-amber-400 mb-2">Rules:</p>
                <p>• Avoid red obstacles (-10 points)</p>
                <p>• Collect yellow power-ups (+50 points)</p>
                <p>• Beat the timer for bonus points!</p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    )
  }

  const config = difficultyConfigs[difficulty]
  const gridSize = config.gridSize
  const cellSize = Math.min(600 / gridSize, 50)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen py-20 px-6 relative flex items-center justify-center"
    >
      <div className="container mx-auto max-w-6xl">
        {/* Game HUD */}
        <div className="flex justify-between items-center mb-8">
          <motion.button
            onClick={() => {
              setDifficulty(null)
              setGameStarted(false)
            }}
            className="px-6 py-3 glass-effect rounded-full font-semibold hover:bg-white/10"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            ← Change Difficulty
          </motion.button>

          <div className="flex gap-6">
            <div className="glass-effect rounded-xl px-6 py-3">
              <span className="text-gray-400">Score:</span>
              <span className="ml-2 text-2xl font-bold text-amber-400">{score}</span>
            </div>
            <div className="glass-effect rounded-xl px-6 py-3">
              <span className="text-gray-400">Time:</span>
              <span className={`ml-2 text-2xl font-bold ${timeLeft < 10 ? 'text-red-400 animate-pulse' : 'text-green-400'}`}>
                {timeLeft}s
              </span>
            </div>
            <div className="glass-effect rounded-xl px-6 py-3">
              <span className="text-gray-400">Power-Ups:</span>
              <span className="ml-2 text-2xl font-bold text-purple-400">{collectedPowerUps}</span>
            </div>
          </div>
        </div>

        {/* Game Grid */}
        <div className="flex justify-center">
          <div
            className="glass-effect rounded-xl p-4 relative"
            style={{
              width: gridSize * cellSize + 32,
              height: gridSize * cellSize + 32,
            }}
          >
            <div
              className="relative"
              style={{
                width: gridSize * cellSize,
                height: gridSize * cellSize,
              }}
            >
              {/* Grid cells */}
              {[...Array(gridSize)].map((_, y) =>
                [...Array(gridSize)].map((_, x) => (
                  <div
                    key={`${x}-${y}`}
                    className="absolute border border-white/5"
                    style={{
                      left: x * cellSize,
                      top: y * cellSize,
                      width: cellSize,
                      height: cellSize,
                    }}
                  />
                ))
              )}

              {/* Target */}
              <motion.div
                className="absolute rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center"
                style={{
                  left: targetPos.x * cellSize,
                  top: targetPos.y * cellSize,
                  width: cellSize,
                  height: cellSize,
                }}
                animate={{
                  boxShadow: [
                    '0 0 20px rgba(16, 185, 129, 0.5)',
                    '0 0 40px rgba(16, 185, 129, 0.8)',
                    '0 0 20px rgba(16, 185, 129, 0.5)',
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Target size={cellSize * 0.6} className="text-white" />
              </motion.div>

              {/* Obstacles */}
              {obstacles.map((obs, i) => (
                <motion.div
                  key={`obs-${i}`}
                  className="absolute rounded bg-gradient-to-br from-red-500 to-rose-600"
                  style={{
                    left: obs.x * cellSize,
                    top: obs.y * cellSize,
                    width: cellSize,
                    height: cellSize,
                  }}
                  animate={{
                    opacity: [0.8, 1, 0.8],
                  }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.1 }}
                />
              ))}

              {/* Power-ups */}
              {powerUps.map((pu, i) => (
                <motion.div
                  key={`pu-${i}`}
                  className="absolute rounded-full bg-gradient-to-br from-yellow-400 to-amber-600 flex items-center justify-center"
                  style={{
                    left: pu.x * cellSize + cellSize * 0.25,
                    top: pu.y * cellSize + cellSize * 0.25,
                    width: cellSize * 0.5,
                    height: cellSize * 0.5,
                  }}
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 180, 360],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Sparkles size={cellSize * 0.3} className="text-white" />
                </motion.div>
              ))}

              {/* Player */}
              <motion.div
                className="absolute rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center"
                animate={{
                  left: playerPos.x * cellSize,
                  top: playerPos.y * cellSize,
                }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                style={{
                  width: cellSize,
                  height: cellSize,
                  boxShadow: '0 0 20px rgba(6, 182, 212, 0.8)',
                }}
              >
                <Brain size={cellSize * 0.6} className="text-white" />
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Game Over Modal */}
      <AnimatePresence>
        {gameOver && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-xl flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              className="glass-effect rounded-2xl p-12 max-w-md text-center"
            >
              {won ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1 }}
                  >
                    <Trophy size={80} className="text-amber-400 mx-auto mb-6" />
                  </motion.div>
                  <h2 className="text-4xl font-display font-bold text-amber-400 mb-4">Victory!</h2>
                  <p className="text-xl text-gray-300 mb-6">You reached the target!</p>
                </>
              ) : (
                <>
                  <div className="text-6xl mb-6">⏰</div>
                  <h2 className="text-4xl font-display font-bold text-red-400 mb-4">Time's Up!</h2>
                  <p className="text-xl text-gray-300 mb-6">Better luck next time!</p>
                </>
              )}

              <div className="space-y-2 mb-8">
                <p className="text-2xl">Final Score: <span className="text-amber-400 font-bold">{score}</span></p>
                {highScores[difficulty] > 0 && (
                  <p className="text-lg text-gray-400">High Score: {highScores[difficulty]}</p>
                )}
              </div>

              <div className="flex gap-4">
                <motion.button
                  onClick={() => initializeGame(difficulty)}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-amber-500 to-yellow-600 rounded-lg font-semibold"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Play Again
                </motion.button>
                <motion.button
                  onClick={() => {
                    setDifficulty(null)
                    setGameStarted(false)
                  }}
                  className="flex-1 px-6 py-3 glass-effect rounded-lg font-semibold"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Change Mode
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

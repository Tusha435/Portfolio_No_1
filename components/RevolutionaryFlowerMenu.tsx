'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Home,
  Briefcase,
  Brain,
  Sparkles,
  Mail,
  User,
  Gamepad2,
  Map,
} from 'lucide-react'

interface Petal {
  id: number
  title: string
  icon: typeof Home
  gradient: string
  angle: number
  page: string
}

const petals: Petal[] = [
  {
    id: 1,
    title: 'Home',
    icon: Home,
    gradient: 'from-amber-400 to-yellow-600',
    angle: 0,
    page: 'home',
  },
  {
    id: 2,
    title: 'Projects',
    icon: Briefcase,
    gradient: 'from-cyan-400 to-blue-500',
    angle: 60,
    page: 'projects',
  },
  {
    id: 3,
    title: 'Skills',
    icon: Brain,
    gradient: 'from-lime-400 to-green-500',
    angle: 120,
    page: 'skills',
  },
  {
    id: 4,
    title: 'Experience',
    icon: Sparkles,
    gradient: 'from-purple-400 to-pink-500',
    angle: 180,
    page: 'experience',
  },
  {
    id: 5,
    title: 'About',
    icon: User,
    gradient: 'from-indigo-400 to-blue-600',
    angle: 240,
    page: 'about',
  },
  {
    id: 6,
    title: 'Contact',
    icon: Mail,
    gradient: 'from-rose-400 to-pink-500',
    angle: 300,
    page: 'contact',
  },
]

interface Particle {
  id: number
  x: number
  y: number
  targetX: number
  targetY: number
  color: string
}

interface RevolutionaryFlowerMenuProps {
  onNavigate: (page: string, color: string) => void
  onShowBlueprint: () => void
}

export default function RevolutionaryFlowerMenu({ onNavigate, onShowBlueprint }: RevolutionaryFlowerMenuProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [hoveredPetal, setHoveredPetal] = useState<number | null>(null)
  const [selectedPetal, setSelectedPetal] = useState<number | null>(null)
  const [particles, setParticles] = useState<Particle[]>([])

  useEffect(() => {
    const timer = setTimeout(() => setIsOpen(true), 500)
    return () => clearTimeout(timer)
  }, [])

  const createParticles = (petal: Petal) => {
    const radius = 200
    const angleRad = (petal.angle * Math.PI) / 180
    const startX = Math.cos(angleRad) * radius
    const startY = Math.sin(angleRad) * radius

    const newParticles: Particle[] = []
    for (let i = 0; i < 30; i++) {
      newParticles.push({
        id: Date.now() + i,
        x: startX + (Math.random() - 0.5) * 40,
        y: startY + (Math.random() - 0.5) * 40,
        targetX: 0,
        targetY: window.innerHeight,
        color: petal.gradient,
      })
    }
    setParticles(newParticles)
  }

  const handlePetalClick = (petal: Petal) => {
    setSelectedPetal(petal.id)
    createParticles(petal)

    setTimeout(() => {
      onNavigate(petal.page, petal.gradient)
    }, 1200)
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center overflow-hidden pointer-events-none z-50">
      {/* Particle System */}
      <AnimatePresence>
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className={`absolute w-3 h-3 rounded-full bg-gradient-to-r ${particle.color}`}
            initial={{
              x: particle.x,
              y: particle.y,
              opacity: 1,
              scale: 1,
            }}
            animate={{
              x: particle.targetX + (Math.random() - 0.5) * 200,
              y: particle.targetY,
              opacity: 0,
              scale: 0.5,
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 1,
              ease: [0.76, 0, 0.24, 1],
            }}
            style={{
              left: '50%',
              top: '50%',
              boxShadow: `0 0 10px rgba(255, 215, 0, 0.6)`,
            }}
          />
        ))}
      </AnimatePresence>

      {/* Center Core - Blueprint Button */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="relative z-20 pointer-events-auto"
      >
        <motion.button
          onClick={onShowBlueprint}
          className="w-40 h-40 rounded-full bg-gradient-to-br from-amber-500 via-yellow-500 to-amber-600 flex items-center justify-center shadow-2xl cursor-pointer relative group"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="w-36 h-36 rounded-full bg-dark/90 backdrop-blur-sm flex flex-col items-center justify-center gap-2">
            <Map size={40} className="text-amber-400" />
            <span className="text-amber-400 font-bold text-sm">Blueprint</span>
          </div>

          {/* Pulsing rings */}
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute inset-0 rounded-full border-2 border-amber-400"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.6, 0, 0.6],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 1,
              }}
            />
          ))}

          {/* Glow effect on hover */}
          <div className="absolute inset-0 rounded-full bg-amber-500 blur-2xl opacity-0 group-hover:opacity-50 transition-opacity" />
        </motion.button>
      </motion.div>

      {/* Petals */}
      <AnimatePresence>
        {isOpen &&
          petals.map((petal, index) => {
            const Icon = petal.icon
            const radius = 240
            const angleRad = (petal.angle * Math.PI) / 180
            const x = Math.cos(angleRad) * radius
            const y = Math.sin(angleRad) * radius

            const isHovered = hoveredPetal === petal.id
            const isSelected = selectedPetal === petal.id

            return (
              <motion.div
                key={petal.id}
                initial={{ scale: 0, x: 0, y: 0, opacity: 0 }}
                animate={{
                  scale: isSelected ? 0.5 : 1,
                  x,
                  y,
                  opacity: isSelected ? 0 : 1,
                }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{
                  type: 'spring',
                  stiffness: 200,
                  damping: 25,
                  delay: index * 0.1,
                }}
                className="absolute pointer-events-auto cursor-pointer"
                onMouseEnter={() => setHoveredPetal(petal.id)}
                onMouseLeave={() => setHoveredPetal(null)}
                onClick={() => handlePetalClick(petal)}
                style={{
                  left: '50%',
                  top: '50%',
                  marginLeft: '-70px',
                  marginTop: '-70px',
                }}
              >
                {/* Petal Container */}
                <motion.div
                  className={`relative w-36 h-36 bg-gradient-to-br ${petal.gradient} rounded-2xl flex items-center justify-center shadow-2xl overflow-hidden group`}
                  animate={{
                    scale: isHovered ? 1.15 : 1,
                    rotateZ: isHovered ? 5 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Animated border */}
                  <motion.div
                    className="absolute inset-0 border-4 border-white/20 rounded-2xl"
                    animate={{
                      borderColor: isHovered ? 'rgba(255, 255, 255, 0.6)' : 'rgba(255, 255, 255, 0.2)',
                    }}
                  />

                  {/* Inner glow on hover */}
                  {isHovered && (
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${petal.gradient} blur-2xl opacity-50`}
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                  )}

                  {/* Content */}
                  <div className="relative z-10 flex flex-col items-center justify-center gap-3">
                    <motion.div
                      animate={isHovered ? { rotate: [0, -10, 10, 0] } : {}}
                      transition={{ duration: 0.5 }}
                    >
                      <Icon className="text-white drop-shadow-lg" size={40} />
                    </motion.div>
                    <span className="text-white font-bold text-base drop-shadow-lg">
                      {petal.title}
                    </span>
                  </div>

                  {/* Particle trail on hover */}
                  {isHovered && (
                    <div className="absolute inset-0">
                      {[...Array(6)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute w-2 h-2 rounded-full bg-white"
                          style={{
                            left: '50%',
                            top: '50%',
                          }}
                          animate={{
                            x: [0, Math.cos((i * 60 * Math.PI) / 180) * 60],
                            y: [0, Math.sin((i * 60 * Math.PI) / 180) * 60],
                            opacity: [1, 0],
                            scale: [1, 0],
                          }}
                          transition={{
                            duration: 1,
                            repeat: Infinity,
                            delay: i * 0.1,
                          }}
                        />
                      ))}
                    </div>
                  )}
                </motion.div>

                {/* Connecting energy beam to center */}
                <svg
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                  style={{
                    width: radius * 2 + 140,
                    height: radius * 2 + 140,
                    zIndex: -1,
                  }}
                >
                  <motion.line
                    x1="50%"
                    y1="50%"
                    x2={`${50 + (x / (radius * 2 + 140)) * 100}%`}
                    y2={`${50 + (y / (radius * 2 + 140)) * 100}%`}
                    stroke={`url(#gradient-${petal.id})`}
                    strokeWidth={isHovered ? "3" : "1.5"}
                    strokeDasharray="6 4"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: isHovered ? 0.8 : 0.3 }}
                    transition={{ duration: 1, delay: index * 0.1 + 0.5 }}
                  />
                  <defs>
                    <linearGradient id={`gradient-${petal.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="rgba(255, 215, 0, 0.8)" />
                      <stop offset="100%" stopColor="rgba(255, 215, 0, 0)" />
                    </linearGradient>
                  </defs>
                </svg>
              </motion.div>
            )
          })}
      </AnimatePresence>

      {/* Game petal - special position */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ scale: 0, y: 100, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            transition={{ delay: 0.8, type: 'spring' }}
            className="absolute bottom-20 pointer-events-auto cursor-pointer"
            onClick={() => handlePetalClick({ ...petals[0], page: 'game', icon: Gamepad2, title: 'Neural Game' })}
            style={{ left: '50%', transform: 'translateX(-50%)' }}
          >
            <motion.div
              className="w-28 h-28 bg-gradient-to-br from-fuchsia-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-2xl group"
              whileHover={{ scale: 1.15, rotateZ: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="flex flex-col items-center gap-2">
                <Gamepad2 className="text-white" size={36} />
                <span className="text-white font-bold text-sm">Play Game</span>
              </div>

              <div className="absolute inset-0 rounded-2xl bg-fuchsia-500 blur-xl opacity-0 group-hover:opacity-60 transition-opacity -z-10" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background particles */}
      {isOpen && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(40)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 bg-amber-400 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                scale: [0, 1.5, 0],
                opacity: [0, 0.8, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 3,
              }}
            />
          ))}
        </div>
      )}
    </div>
  )
}

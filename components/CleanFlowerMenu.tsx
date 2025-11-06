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
    gradient: 'from-cyan-400 to-blue-600',
    angle: 60,
    page: 'projects',
  },
  {
    id: 3,
    title: 'Skills',
    icon: Brain,
    gradient: 'from-lime-400 to-green-600',
    angle: 120,
    page: 'skills',
  },
  {
    id: 4,
    title: 'Experience',
    icon: Sparkles,
    gradient: 'from-purple-500 to-pink-600',
    angle: 180,
    page: 'experience',
  },
  {
    id: 5,
    title: 'About',
    icon: User,
    gradient: 'from-indigo-500 to-blue-700',
    angle: 240,
    page: 'about',
  },
  {
    id: 6,
    title: 'Contact',
    icon: Mail,
    gradient: 'from-rose-500 to-pink-700',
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

interface CleanFlowerMenuProps {
  onNavigate: (page: string, color: string) => void
  onShowBlueprint: () => void
}

export default function CleanFlowerMenu({ onNavigate, onShowBlueprint }: CleanFlowerMenuProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [hoveredPetal, setHoveredPetal] = useState<number | null>(null)
  const [selectedPetal, setSelectedPetal] = useState<number | null>(null)
  const [particles, setParticles] = useState<Particle[]>([])

  useEffect(() => {
    const timer = setTimeout(() => setIsOpen(true), 300)
    return () => clearTimeout(timer)
  }, [])

  const createMorphingParticles = (petal: Petal) => {
    const radius = 240
    const angleRad = (petal.angle * Math.PI) / 180
    const startX = Math.cos(angleRad) * radius
    const startY = Math.sin(angleRad) * radius

    const newParticles: Particle[] = []
    // Create explosion of particles
    for (let i = 0; i < 50; i++) {
      const spreadAngle = (Math.random() - 0.5) * Math.PI
      const spreadDistance = Math.random() * 100
      newParticles.push({
        id: Date.now() + i,
        x: startX + Math.cos(spreadAngle) * spreadDistance,
        y: startY + Math.sin(spreadAngle) * spreadDistance,
        targetX: 0,
        targetY: window.innerHeight,
        color: petal.gradient,
      })
    }
    setParticles(newParticles)
  }

  const handlePetalClick = (petal: Petal) => {
    setSelectedPetal(petal.id)
    createMorphingParticles(petal)

    setTimeout(() => {
      onNavigate(petal.page, petal.gradient)
    }, 1400)
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center overflow-hidden pointer-events-none z-50">
      {/* Morphing Particle System */}
      <AnimatePresence>
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className={`absolute rounded-full bg-gradient-to-r ${particle.color}`}
            initial={{
              x: particle.x,
              y: particle.y,
              opacity: 1,
              scale: 1,
            }}
            animate={{
              x: [particle.x, particle.x * 0.5, particle.targetX + (Math.random() - 0.5) * 300],
              y: [particle.y, particle.y * 0.5, particle.targetY],
              opacity: [1, 0.8, 0],
              scale: [1, 1.5, 0.3],
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 1.4,
              ease: [0.76, 0, 0.24, 1],
            }}
            style={{
              left: '50%',
              top: '50%',
              width: 8,
              height: 8,
              boxShadow: `0 0 15px currentColor`,
            }}
          />
        ))}
      </AnimatePresence>

      {/* Center Blueprint Button - CLEAN DESIGN */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2, type: 'spring', stiffness: 200 }}
        className="relative z-20 pointer-events-auto"
      >
        <motion.button
          onClick={onShowBlueprint}
          className="relative w-44 h-44 rounded-full group"
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.95 }}
        >
          {/* Solid outer ring */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-amber-500 via-yellow-500 to-amber-600 p-1">
            {/* Dark inner circle with high contrast */}
            <div className="w-full h-full rounded-full bg-[#0a0a1a] flex flex-col items-center justify-center gap-3 border-2 border-amber-400/30">
              <Map size={48} className="text-amber-400 drop-shadow-[0_0_10px_rgba(251,191,36,0.8)]" />
              <span className="text-amber-400 font-bold text-lg drop-shadow-[0_0_5px_rgba(251,191,36,0.8)]">
                Blueprint
              </span>
            </div>
          </div>

          {/* Pulsing rings */}
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute inset-0 rounded-full border-2 border-amber-400/40"
              animate={{
                scale: [1, 1.4, 1],
                opacity: [0.5, 0, 0.5],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 1,
                ease: 'easeInOut',
              }}
            />
          ))}

          {/* Hover glow */}
          <div className="absolute inset-0 rounded-full bg-amber-500 blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-500" />
        </motion.button>
      </motion.div>

      {/* Petals - CLEAN & READABLE */}
      <AnimatePresence>
        {isOpen &&
          petals.map((petal, index) => {
            const Icon = petal.icon
            const radius = 260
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
                  scale: isSelected ? 0.3 : 1,
                  x,
                  y,
                  opacity: isSelected ? 0 : 1,
                }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{
                  type: 'spring',
                  stiffness: 180,
                  damping: 20,
                  delay: index * 0.08,
                }}
                className="absolute pointer-events-auto cursor-hover"
                onMouseEnter={() => setHoveredPetal(petal.id)}
                onMouseLeave={() => setHoveredPetal(null)}
                onClick={() => handlePetalClick(petal)}
                style={{
                  left: '50%',
                  top: '50%',
                  marginLeft: '-80px',
                  marginTop: '-80px',
                }}
              >
                {/* Petal Card - HIGH CONTRAST */}
                <motion.div
                  className="relative w-40 h-40 rounded-2xl shadow-2xl overflow-hidden group"
                  animate={{
                    scale: isHovered ? 1.2 : 1,
                    rotateZ: isHovered ? 8 : 0,
                  }}
                  transition={{ duration: 0.4, type: 'spring', stiffness: 300 }}
                >
                  {/* Solid gradient background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${petal.gradient}`} />

                  {/* Dark overlay for better text contrast */}
                  <div className="absolute inset-0 bg-black/20" />

                  {/* Border */}
                  <div className="absolute inset-0 border-4 border-white/30 rounded-2xl" />

                  {/* Content with high contrast */}
                  <div className="relative z-10 w-full h-full flex flex-col items-center justify-center gap-4 p-4">
                    <motion.div
                      animate={
                        isHovered
                          ? {
                              rotate: [0, -10, 10, -10, 0],
                              scale: [1, 1.2, 1],
                            }
                          : {}
                      }
                      transition={{ duration: 0.5 }}
                    >
                      <Icon
                        className="text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]"
                        size={48}
                        strokeWidth={2.5}
                      />
                    </motion.div>
                    <span className="text-white font-black text-xl tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] uppercase">
                      {petal.title}
                    </span>
                  </div>

                  {/* Glow effect on hover */}
                  {isHovered && (
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${petal.gradient} blur-2xl opacity-60 -z-10`}
                      initial={{ scale: 0.8 }}
                      animate={{ scale: 1.4 }}
                      transition={{ duration: 0.4 }}
                    />
                  )}

                  {/* Animated particles on hover */}
                  {isHovered && (
                    <>
                      {[...Array(8)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute w-2 h-2 rounded-full bg-white"
                          style={{
                            left: '50%',
                            top: '50%',
                          }}
                          animate={{
                            x: [0, Math.cos((i * 45 * Math.PI) / 180) * 80],
                            y: [0, Math.sin((i * 45 * Math.PI) / 180) * 80],
                            opacity: [1, 0],
                            scale: [1, 0.3],
                          }}
                          transition={{
                            duration: 1.2,
                            repeat: Infinity,
                            delay: i * 0.1,
                          }}
                        />
                      ))}
                    </>
                  )}
                </motion.div>

                {/* Connection beam to center - subtle */}
                <svg
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                  style={{
                    width: radius * 2 + 160,
                    height: radius * 2 + 160,
                    zIndex: -1,
                  }}
                >
                  <motion.line
                    x1="50%"
                    y1="50%"
                    x2={`${50 + (x / (radius * 2 + 160)) * 100}%`}
                    y2={`${50 + (y / (radius * 2 + 160)) * 100}%`}
                    stroke="url(#connection-gradient)"
                    strokeWidth={isHovered ? "3" : "1"}
                    strokeDasharray="10 5"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: isHovered ? 0.6 : 0.2 }}
                    transition={{ duration: 1.2, delay: index * 0.08 + 0.5 }}
                  />
                  <defs>
                    <linearGradient id="connection-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="rgba(251, 191, 36, 0.8)" />
                      <stop offset="100%" stopColor="rgba(251, 191, 36, 0)" />
                    </linearGradient>
                  </defs>
                </svg>
              </motion.div>
            )
          })}
      </AnimatePresence>

      {/* Game Button - RIGHT SIDE - CLEAN */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: 100, opacity: 0, scale: 0.8 }}
            animate={{ x: 0, opacity: 1, scale: 1 }}
            transition={{ delay: 1, type: 'spring', stiffness: 200 }}
            className="absolute right-12 top-1/2 -translate-y-1/2 pointer-events-auto"
          >
            <motion.button
              onClick={() => handlePetalClick({ ...petals[0], page: 'game', icon: Gamepad2, title: 'Play Game', gradient: 'from-fuchsia-500 to-purple-700' })}
              className="relative w-36 h-36 rounded-2xl shadow-2xl overflow-hidden group cursor-hover"
              whileHover={{ scale: 1.15, rotateZ: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              {/* Solid gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500 to-purple-700" />

              {/* Dark overlay */}
              <div className="absolute inset-0 bg-black/20" />

              {/* Border */}
              <div className="absolute inset-0 border-4 border-white/30 rounded-2xl" />

              {/* Content */}
              <div className="relative z-10 w-full h-full flex flex-col items-center justify-center gap-3">
                <Gamepad2
                  className="text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]"
                  size={44}
                  strokeWidth={2.5}
                />
                <span className="text-white font-black text-lg drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] uppercase">
                  Play Game
                </span>
              </div>

              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl bg-fuchsia-500 blur-2xl opacity-0 group-hover:opacity-60 -z-10 transition-opacity duration-500" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background floating particles - subtle */}
      {isOpen && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-amber-400/30 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                scale: [0, 1.5, 0],
                opacity: [0, 0.6, 0],
              }}
              transition={{
                duration: 4 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 4,
              }}
            />
          ))}
        </div>
      )}
    </div>
  )
}

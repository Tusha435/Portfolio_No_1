'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Home,
  Briefcase,
  Brain,
  Sparkles,
  Mail,
  User
} from 'lucide-react'

interface Petal {
  id: number
  title: string
  icon: typeof Home
  color: string
  gradient: string
  angle: number
  page: string
}

const petals: Petal[] = [
  {
    id: 1,
    title: 'Home',
    icon: Home,
    color: 'petal-magenta',
    gradient: 'from-fuchsia-500 to-purple-600',
    angle: 0,
    page: 'home',
  },
  {
    id: 2,
    title: 'Projects',
    icon: Briefcase,
    color: 'petal-cyan',
    gradient: 'from-cyan-400 to-blue-500',
    angle: 60,
    page: 'projects',
  },
  {
    id: 3,
    title: 'Skills',
    icon: Brain,
    color: 'petal-lime',
    gradient: 'from-lime-400 to-green-500',
    angle: 120,
    page: 'skills',
  },
  {
    id: 4,
    title: 'Experience',
    icon: Sparkles,
    color: 'petal-coral',
    gradient: 'from-rose-400 to-pink-500',
    angle: 180,
    page: 'experience',
  },
  {
    id: 5,
    title: 'About',
    icon: User,
    color: 'petal-blue',
    gradient: 'from-blue-400 to-indigo-600',
    angle: 240,
    page: 'about',
  },
  {
    id: 6,
    title: 'Contact',
    icon: Mail,
    color: 'petal-pink',
    gradient: 'from-pink-400 to-rose-500',
    angle: 300,
    page: 'contact',
  },
]

interface FlowerMenuProps {
  onNavigate: (page: string, color: string) => void
}

export default function FlowerMenu({ onNavigate }: FlowerMenuProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [hoveredPetal, setHoveredPetal] = useState<number | null>(null)
  const [selectedPetal, setSelectedPetal] = useState<number | null>(null)

  useEffect(() => {
    // Bloom animation on mount
    const timer = setTimeout(() => setIsOpen(true), 500)
    return () => clearTimeout(timer)
  }, [])

  const handlePetalClick = (petal: Petal) => {
    setSelectedPetal(petal.id)
    // Trigger page transition
    setTimeout(() => {
      onNavigate(petal.page, petal.gradient)
    }, 800)
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
      {/* Center Core */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="relative z-20 pointer-events-auto"
      >
        {/* Pulsating Core */}
        <motion.div
          className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-cyan-500 flex items-center justify-center shadow-2xl"
          animate={{
            scale: [1, 1.05, 1],
            boxShadow: [
              '0 0 40px rgba(236, 72, 153, 0.3)',
              '0 0 80px rgba(236, 72, 153, 0.6)',
              '0 0 40px rgba(236, 72, 153, 0.3)',
            ],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-28 h-28 rounded-full bg-dark/90 backdrop-blur-sm flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 via-cyan-400 to-lime-400 font-display font-bold text-2xl"
            >
              DS
            </motion.div>
          </div>
        </motion.div>

        {/* Rotating Ring */}
        <motion.div
          className="absolute inset-0 border-2 border-purple-500/30 rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        />
      </motion.div>

      {/* Petals */}
      <AnimatePresence>
        {isOpen &&
          petals.map((petal, index) => {
            const Icon = petal.icon
            const radius = 200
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
                  scale: isSelected ? 20 : 1,
                  x: isSelected ? 0 : x,
                  y: isSelected ? 0 : y,
                  opacity: isSelected ? 0.3 : 1,
                }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{
                  type: 'spring',
                  stiffness: 150,
                  damping: 20,
                  delay: index * 0.1,
                }}
                className="absolute pointer-events-auto cursor-pointer"
                onMouseEnter={() => setHoveredPetal(petal.id)}
                onMouseLeave={() => setHoveredPetal(null)}
                onClick={() => handlePetalClick(petal)}
                style={{
                  left: '50%',
                  top: '50%',
                  marginLeft: '-60px',
                  marginTop: '-60px',
                }}
              >
                {/* Petal Shape */}
                <motion.div
                  className={`relative w-32 h-32 bg-gradient-to-br ${petal.gradient} rounded-full flex items-center justify-center shadow-lg`}
                  animate={{
                    scale: isHovered ? 1.2 : 1,
                    rotate: isHovered ? [0, 5, -5, 0] : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  style={{
                    clipPath: isSelected
                      ? 'circle(50%)'
                      : 'ellipse(50% 60% at 50% 40%)',
                  }}
                >
                  {/* Glow Effect */}
                  {isHovered && (
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${petal.gradient} rounded-full blur-xl opacity-75`}
                      animate={{ scale: [1, 1.5, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    />
                  )}

                  {/* Content */}
                  <div className="relative z-10 flex flex-col items-center justify-center gap-2">
                    <Icon className="text-white drop-shadow-lg" size={32} />
                    <span className="text-white font-semibold text-sm drop-shadow">
                      {petal.title}
                    </span>
                  </div>
                </motion.div>

                {/* Connecting Line to Center */}
                <motion.div
                  className={`absolute top-1/2 left-1/2 w-0.5 bg-gradient-to-r ${petal.gradient} opacity-20`}
                  style={{
                    height: `${radius - 64}px`,
                    transformOrigin: 'top center',
                    transform: `translate(-50%, -50%) rotate(${petal.angle + 180}deg)`,
                  }}
                  animate={{
                    opacity: isHovered ? 0.6 : 0.2,
                  }}
                />
              </motion.div>
            )
          })}
      </AnimatePresence>

      {/* Background Particles */}
      {isOpen && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-purple-400 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                scale: [0, 1, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </motion.div>
      )}
    </div>
  )
}

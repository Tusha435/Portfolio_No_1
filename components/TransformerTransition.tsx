'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

interface TransformerTransitionProps {
  isActive: boolean
  color: string
}

export default function TransformerTransition({ isActive, color }: TransformerTransitionProps) {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; angle: number }>>([])

  useEffect(() => {
    if (isActive) {
      // Create explosion particles
      const newParticles = Array.from({ length: 100 }, (_, i) => ({
        id: i,
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
        angle: (i * 360) / 100,
      }))
      setParticles(newParticles)
    }
  }, [isActive])

  if (!isActive) return null

  return (
    <div className="fixed inset-0 z-[100] pointer-events-none">
      {/* Liquid Morphing Circles - Multi-layer */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={`circle-${i}`}
          className={`fixed left-1/2 top-1/2 rounded-full bg-gradient-to-br ${color}`}
          initial={{
            x: '-50%',
            y: '-50%',
            scale: 0,
            opacity: 0.8,
          }}
          animate={{
            scale: [0, 15, 20],
            opacity: [0.8, 0.4, 0],
            rotate: i % 2 === 0 ? 360 : -360,
          }}
          transition={{
            duration: 1.8,
            delay: i * 0.08,
            ease: [0.76, 0, 0.24, 1],
          }}
          style={{
            width: 150 + i * 50,
            height: 150 + i * 50,
            filter: `blur(${i * 3}px)`,
            mixBlendMode: 'screen',
          }}
        />
      ))}

      {/* Particle Explosion System */}
      {particles.map((particle) => {
        const distance = 150 + Math.random() * 300
        const endX = Math.cos((particle.angle * Math.PI) / 180) * distance
        const endY = Math.sin((particle.angle * Math.PI) / 180) * distance

        return (
          <motion.div
            key={particle.id}
            className={`fixed w-3 h-3 rounded-full bg-gradient-to-r ${color}`}
            style={{
              left: particle.x,
              top: particle.y,
            }}
            initial={{
              x: 0,
              y: 0,
              scale: 0,
              opacity: 1,
            }}
            animate={{
              x: endX,
              y: endY,
              scale: [0, 1.5, 0],
              opacity: [1, 0.8, 0],
            }}
            transition={{
              duration: 1.5,
              delay: Math.random() * 0.3,
              ease: 'easeOut',
            }}
          />
        )
      })}

      {/* Holographic Shards */}
      {[...Array(12)].map((_, i) => {
        const angle = (i * 360) / 12
        const distance = 200

        return (
          <motion.div
            key={`shard-${i}`}
            className="fixed"
            style={{
              left: '50%',
              top: '50%',
              width: 80,
              height: 200,
            }}
            initial={{
              x: '-50%',
              y: '-50%',
              scale: 0,
              opacity: 0,
              rotateZ: angle,
            }}
            animate={{
              x: ['-50%', `${Math.cos((angle * Math.PI) / 180) * distance - 40}px`],
              y: ['-50%', `${Math.sin((angle * Math.PI) / 180) * distance - 100}px`],
              scale: [0, 1, 0.5],
              opacity: [0, 0.6, 0],
              rotateZ: [angle, angle + 180],
            }}
            transition={{
              duration: 1.6,
              delay: i * 0.05,
              ease: [0.76, 0, 0.24, 1],
            }}
          >
            <div
              className={`w-full h-full bg-gradient-to-br ${color} opacity-70`}
              style={{
                clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
                boxShadow: `0 0 30px currentColor`,
              }}
            />
          </motion.div>
        )
      })}

      {/* Energy Rings */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={`ring-${i}`}
          className={`fixed left-1/2 top-1/2 rounded-full border-4`}
          style={{
            borderColor: `rgba(251, 191, 36, ${0.8 - i * 0.1})`,
            width: 100 + i * 80,
            height: 100 + i * 80,
          }}
          initial={{
            x: '-50%',
            y: '-50%',
            scale: 0,
            opacity: 0,
            rotate: 0,
          }}
          animate={{
            scale: [0, 1.5, 2],
            opacity: [0, 0.8, 0],
            rotate: i % 2 === 0 ? 720 : -720,
          }}
          transition={{
            duration: 2,
            delay: i * 0.1,
            ease: 'easeOut',
          }}
        />
      ))}

      {/* Digital Matrix Effect */}
      <motion.div
        className="fixed inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.6, 0] }}
        transition={{ duration: 1.5 }}
        style={{
          background: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(251, 191, 36, 0.1) 2px,
            rgba(251, 191, 36, 0.1) 4px
          )`,
        }}
      />

      {/* Lightning Bolts */}
      {[...Array(8)].map((_, i) => {
        const angle = (i * 360) / 8
        return (
          <motion.div
            key={`bolt-${i}`}
            className="fixed left-1/2 top-1/2 h-1 bg-gradient-to-r from-amber-400 via-yellow-300 to-transparent origin-left"
            style={{
              width: 300,
              transform: `rotate(${angle}deg)`,
            }}
            initial={{
              scaleX: 0,
              opacity: 0,
            }}
            animate={{
              scaleX: [0, 1, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 0.8,
              delay: 0.5 + i * 0.05,
              ease: 'easeInOut',
            }}
          />
        )
      })}

      {/* Vortex Spiral */}
      {[...Array(20)].map((_, i) => {
        const rotation = i * 18
        const scale = 1 - i * 0.04

        return (
          <motion.div
            key={`vortex-${i}`}
            className={`fixed left-1/2 top-1/2 w-full h-full max-w-2xl max-h-2xl rounded-full border-2 border-amber-400/20`}
            initial={{
              x: '-50%',
              y: '-50%',
              scale: scale,
              rotate: rotation,
              opacity: 0,
            }}
            animate={{
              scale: [scale, scale * 2],
              rotate: [rotation, rotation + 360],
              opacity: [0, 0.3, 0],
            }}
            transition={{
              duration: 2,
              delay: i * 0.02,
              ease: 'easeOut',
            }}
          />
        )
      })}

      {/* Shockwave */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={`shockwave-${i}`}
          className="fixed left-1/2 top-1/2 rounded-full"
          style={{
            width: 100,
            height: 100,
            border: '3px solid rgba(251, 191, 36, 0.8)',
            boxShadow: '0 0 40px rgba(251, 191, 36, 0.6)',
          }}
          initial={{
            x: '-50%',
            y: '-50%',
            scale: 0,
            opacity: 1,
          }}
          animate={{
            scale: 15,
            opacity: 0,
          }}
          transition={{
            duration: 1.5,
            delay: i * 0.2,
            ease: 'easeOut',
          }}
        />
      ))}

      {/* Hexagonal Grid Transformation */}
      <svg className="fixed inset-0 w-full h-full pointer-events-none">
        <defs>
          <pattern id="hexPattern" x="0" y="0" width="60" height="52" patternUnits="userSpaceOnUse">
            <path
              d="M30,0 L52,15 L52,37 L30,52 L8,37 L8,15 Z"
              fill="none"
              stroke="rgba(251, 191, 36, 0.3)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <motion.rect
          width="100%"
          height="100%"
          fill="url(#hexPattern)"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.5, 0] }}
          transition={{ duration: 1.5, delay: 0.3 }}
        />
      </svg>

      {/* Prism Light Beams */}
      {[...Array(12)].map((_, i) => {
        const rotation = i * 30
        return (
          <motion.div
            key={`beam-${i}`}
            className="fixed left-1/2 top-1/2 origin-left"
            style={{
              width: 1000,
              height: 100,
              background: `linear-gradient(90deg, transparent, rgba(251, 191, 36, 0.2), transparent)`,
              transform: `rotate(${rotation}deg)`,
              filter: 'blur(5px)',
            }}
            initial={{
              scaleX: 0,
              opacity: 0,
            }}
            animate={{
              scaleX: [0, 1],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: 1.2,
              delay: 0.8 + i * 0.03,
              ease: 'easeOut',
            }}
          />
        )
      })}

      {/* Central Loading Text */}
      <motion.div
        className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center z-10"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: [0, 1, 1, 0], scale: [0, 1.2, 1, 0] }}
        transition={{ duration: 1.8, times: [0, 0.2, 0.8, 1] }}
      >
        <div className="text-6xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 mb-4">
          TRANSFORMING
        </div>
        <div className="flex gap-2 justify-center">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="w-3 h-3 rounded-full bg-amber-400"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </div>
      </motion.div>

      {/* Energy Field Distortion */}
      <motion.div
        className="fixed inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.3, 0] }}
        transition={{ duration: 1.5 }}
        style={{
          background: `radial-gradient(circle at 50% 50%, rgba(251, 191, 36, 0.2), transparent 60%)`,
          filter: 'blur(40px)',
        }}
      />
    </div>
  )
}

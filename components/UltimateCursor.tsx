'use client'

import { useEffect, useState, useRef } from 'react'
import { motion, useSpring, useMotionValue, AnimatePresence } from 'framer-motion'

interface TrailParticle {
  id: number
  x: number
  y: number
  color: string
  size: number
}

export default function UltimateCursor() {
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)
  const [hoverText, setHoverText] = useState('')
  const [cursorColor, setCursorColor] = useState('#FFD700')

  const cursorX = useMotionValue(0)
  const cursorY = useMotionValue(0)

  const springConfig = { damping: 20, stiffness: 300, mass: 0.5 }
  const cursorXSpring = useSpring(cursorX, springConfig)
  const cursorYSpring = useSpring(cursorY, springConfig)

  const [trail, setTrail] = useState<TrailParticle[]>([])
  const [explosionParticles, setExplosionParticles] = useState<TrailParticle[]>([])
  const trailIdRef = useRef(0)

  useEffect(() => {
    const updateCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)

      // Create trail particles
      if (Math.random() > 0.5) {
        const newParticle: TrailParticle = {
          id: trailIdRef.current++,
          x: e.clientX,
          y: e.clientY,
          color: cursorColor,
          size: Math.random() * 4 + 2,
        }
        setTrail((prev) => [...prev.slice(-30), newParticle])
      }
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement

      if (target.tagName === 'BUTTON' || target.closest('button')) {
        setIsHovering(true)
        setHoverText('CLICK')
        setCursorColor('#00FFFF')
      } else if (target.tagName === 'A' || target.closest('a')) {
        setIsHovering(true)
        setHoverText('VISIT')
        setCursorColor('#FF00FF')
      } else if (target.classList.contains('cursor-hover')) {
        setIsHovering(true)
        setHoverText('EXPLORE')
        setCursorColor('#FFD700')
      } else {
        setIsHovering(false)
        setHoverText('')
        setCursorColor('#FFD700')
      }
    }

    const handleMouseDown = (e: MouseEvent) => {
      setIsClicking(true)

      // Create explosion effect
      const particles: TrailParticle[] = []
      for (let i = 0; i < 20; i++) {
        particles.push({
          id: Date.now() + i,
          x: e.clientX,
          y: e.clientY,
          color: cursorColor,
          size: Math.random() * 6 + 2,
        })
      }
      setExplosionParticles(particles)
      setTimeout(() => setExplosionParticles([]), 1000)
    }

    const handleMouseUp = () => setIsClicking(false)

    window.addEventListener('mousemove', updateCursor)
    window.addEventListener('mouseover', handleMouseOver)
    window.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mouseup', handleMouseUp)

    return () => {
      window.removeEventListener('mousemove', updateCursor)
      window.removeEventListener('mouseover', handleMouseOver)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [cursorX, cursorY, cursorColor])

  useEffect(() => {
    const interval = setInterval(() => {
      setTrail((prev) => prev.filter((p) => Date.now() - p.id < 2000))
    }, 100)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden md:block">
      {/* Galaxy Trail */}
      {trail.map((particle, index) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            left: particle.x - particle.size / 2,
            top: particle.y - particle.size / 2,
            width: particle.size,
            height: particle.size,
            background: `radial-gradient(circle, ${particle.color}, transparent)`,
            boxShadow: `0 0 ${particle.size * 2}px ${particle.color}`,
          }}
          initial={{ scale: 1, opacity: 0.8 }}
          animate={{ scale: 0, opacity: 0 }}
          transition={{ duration: 2, ease: 'easeOut' }}
        />
      ))}

      {/* Explosion Particles */}
      {explosionParticles.map((particle, i) => {
        const angle = (i * 360) / 20
        const distance = 60
        return (
          <motion.div
            key={particle.id}
            className="absolute rounded-full"
            style={{
              left: particle.x,
              top: particle.y,
              width: particle.size,
              height: particle.size,
              background: `radial-gradient(circle, ${particle.color}, transparent)`,
              boxShadow: `0 0 10px ${particle.color}`,
            }}
            animate={{
              x: Math.cos((angle * Math.PI) / 180) * distance,
              y: Math.sin((angle * Math.PI) / 180) * distance,
              opacity: 0,
              scale: 0,
            }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        )
      })}

      {/* Outer Ring 1 - Rotating */}
      <motion.div
        className="absolute rounded-full border-2"
        style={{
          left: cursorXSpring,
          top: cursorYSpring,
          x: '-50%',
          y: '-50%',
          width: isHovering ? 100 : 80,
          height: isHovering ? 100 : 80,
          borderColor: cursorColor,
          boxShadow: `0 0 30px ${cursorColor}`,
        }}
        animate={{
          rotate: 360,
          width: isHovering ? 100 : 80,
          height: isHovering ? 100 : 80,
        }}
        transition={{
          rotate: { duration: 8, repeat: Infinity, ease: 'linear' },
          width: { duration: 0.3 },
          height: { duration: 0.3 },
        }}
      >
        {/* Light Rays */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute top-1/2 left-1/2 h-0.5 origin-left"
            style={{
              width: isHovering ? '60px' : '40px',
              background: `linear-gradient(to right, ${cursorColor}, transparent)`,
              transform: `rotate(${i * 45}deg)`,
            }}
            animate={{
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.1,
            }}
          />
        ))}
      </motion.div>

      {/* Outer Ring 2 - Counter-rotating */}
      <motion.div
        className="absolute rounded-full border-2 border-dashed"
        style={{
          left: cursorXSpring,
          top: cursorYSpring,
          x: '-50%',
          y: '-50%',
          width: isHovering ? 70 : 60,
          height: isHovering ? 70 : 60,
          borderColor: cursorColor,
          opacity: 0.6,
        }}
        animate={{
          rotate: -360,
          scale: isClicking ? 0.8 : 1,
        }}
        transition={{
          rotate: { duration: 6, repeat: Infinity, ease: 'linear' },
          scale: { duration: 0.2 },
        }}
      />

      {/* Middle Ring with Glow */}
      <motion.div
        className="absolute rounded-full"
        style={{
          left: cursorXSpring,
          top: cursorYSpring,
          x: '-50%',
          y: '-50%',
          width: isHovering ? 50 : 40,
          height: isHovering ? 50 : 40,
          background: `radial-gradient(circle, ${cursorColor}22, transparent 70%)`,
          border: `1px solid ${cursorColor}`,
          boxShadow: `0 0 20px ${cursorColor}, inset 0 0 20px ${cursorColor}33`,
        }}
        animate={{
          scale: isClicking ? [1, 1.3, 1] : [1, 1.1, 1],
        }}
        transition={{
          duration: isClicking ? 0.3 : 2,
          repeat: isClicking ? 0 : Infinity,
        }}
      />

      {/* Orbital Particles */}
      {isHovering &&
        [...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              left: cursorXSpring,
              top: cursorYSpring,
              width: 4,
              height: 4,
              background: cursorColor,
              boxShadow: `0 0 8px ${cursorColor}`,
            }}
            animate={{
              x: [
                -25,
                Math.cos(((i * 60 + 0) * Math.PI) / 180) * 35,
                Math.cos(((i * 60 + 120) * Math.PI) / 180) * 35,
                Math.cos(((i * 60 + 240) * Math.PI) / 180) * 35,
                -25,
              ],
              y: [
                -25,
                Math.sin(((i * 60 + 0) * Math.PI) / 180) * 35,
                Math.sin(((i * 60 + 120) * Math.PI) / 180) * 35,
                Math.sin(((i * 60 + 240) * Math.PI) / 180) * 35,
                -25,
              ],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'linear',
              delay: i * 0.5,
            }}
          />
        ))}

      {/* Inner Core */}
      <motion.div
        className="absolute rounded-full"
        style={{
          left: cursorXSpring,
          top: cursorYSpring,
          x: '-50%',
          y: '-50%',
          width: isClicking ? 20 : 16,
          height: isClicking ? 20 : 16,
          background: `radial-gradient(circle, ${cursorColor}, ${cursorColor}99)`,
          boxShadow: `0 0 20px ${cursorColor}, 0 0 40px ${cursorColor}88`,
        }}
        animate={{
          width: isClicking ? 20 : 16,
          height: isClicking ? 20 : 16,
          scale: [1, 1.2, 1],
        }}
        transition={{
          scale: { duration: 1, repeat: Infinity },
          width: { duration: 0.1 },
          height: { duration: 0.1 },
        }}
      />

      {/* Center Dot */}
      <motion.div
        className="absolute rounded-full"
        style={{
          left: cursorXSpring,
          top: cursorYSpring,
          x: '-50%',
          y: '-50%',
          width: 6,
          height: 6,
          background: '#ffffff',
          boxShadow: `0 0 10px #ffffff`,
        }}
      />

      {/* Hover Text Label */}
      <AnimatePresence>
        {hoverText && (
          <motion.div
            className="absolute px-4 py-2 rounded-full font-bold text-sm whitespace-nowrap"
            style={{
              left: cursorXSpring,
              top: cursorYSpring,
              x: '-50%',
              y: '-150%',
              background: `linear-gradient(135deg, ${cursorColor}22, ${cursorColor}44)`,
              border: `2px solid ${cursorColor}`,
              color: cursorColor,
              boxShadow: `0 0 20px ${cursorColor}66`,
              backdropFilter: 'blur(10px)',
            }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
          >
            {hoverText}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Ripple Waves on Click */}
      {isClicking &&
        [...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full border-2"
            style={{
              left: cursorXSpring,
              top: cursorYSpring,
              x: '-50%',
              y: '-50%',
              width: 40,
              height: 40,
              borderColor: cursorColor,
            }}
            initial={{ scale: 1, opacity: 0.8 }}
            animate={{
              scale: 4,
              opacity: 0,
            }}
            transition={{
              duration: 1,
              delay: i * 0.1,
              ease: 'easeOut',
            }}
          />
        ))}

      {/* Distortion Field (Hover Effect) */}
      {isHovering && (
        <motion.div
          className="absolute rounded-full"
          style={{
            left: cursorXSpring,
            top: cursorYSpring,
            x: '-50%',
            y: '-50%',
            width: 150,
            height: 150,
            background: `radial-gradient(circle, ${cursorColor}11, transparent 70%)`,
            filter: 'blur(20px)',
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
        />
      )}

      {/* Sound Wave Visualization */}
      {isClicking &&
        [...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              left: cursorXSpring,
              top: cursorYSpring,
              x: '-50%',
              y: '-50%',
              width: 60 + i * 30,
              height: 60 + i * 30,
              border: `2px solid ${cursorColor}`,
              opacity: 0.3,
            }}
            initial={{ scale: 0.5 }}
            animate={{
              scale: [0.5, 2],
              opacity: [0.6, 0],
            }}
            transition={{
              duration: 1.5,
              delay: i * 0.2,
              ease: 'easeOut',
            }}
          />
        ))}
    </div>
  )
}

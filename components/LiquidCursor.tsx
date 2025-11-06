'use client'

import { useEffect, useState, useRef } from 'react'
import { motion, useSpring, useMotionValue } from 'framer-motion'

export default function LiquidCursor() {
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)
  const cursorX = useMotionValue(0)
  const cursorY = useMotionValue(0)

  const springConfig = { damping: 25, stiffness: 200 }
  const cursorXSpring = useSpring(cursorX, springConfig)
  const cursorYSpring = useSpring(cursorY, springConfig)

  // Trail particles
  const [trail, setTrail] = useState<{ x: number; y: number; id: number }[]>([])
  const trailIdRef = useRef(0)

  useEffect(() => {
    const updateCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)

      // Add trail particle
      if (Math.random() > 0.7) {
        const newParticle = {
          x: e.clientX,
          y: e.clientY,
          id: trailIdRef.current++,
        }
        setTrail((prev) => [...prev.slice(-20), newParticle])
      }
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.closest('button') ||
        target.closest('a') ||
        target.classList.contains('cursor-hover')
      ) {
        setIsHovering(true)
      } else {
        setIsHovering(false)
      }
    }

    const handleMouseDown = () => setIsClicking(true)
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
  }, [cursorX, cursorY])

  // Clean up old trail particles
  useEffect(() => {
    const interval = setInterval(() => {
      setTrail((prev) => prev.slice(-15))
    }, 100)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden md:block">
      {/* Trail particles */}
      {trail.map((particle, index) => (
        <motion.div
          key={particle.id}
          className="absolute w-2 h-2 rounded-full"
          style={{
            left: particle.x - 4,
            top: particle.y - 4,
            background: `radial-gradient(circle, rgba(255, 215, 0, ${
              (index / trail.length) * 0.6
            }), transparent)`,
          }}
          initial={{ scale: 1, opacity: 0.8 }}
          animate={{ scale: 0, opacity: 0 }}
          transition={{ duration: 0.6 }}
        />
      ))}

      {/* Main cursor - Outer ring */}
      <motion.div
        className="absolute rounded-full border-2 mix-blend-difference"
        style={{
          left: cursorXSpring,
          top: cursorYSpring,
          x: '-50%',
          y: '-50%',
          width: isHovering ? 60 : isClicking ? 40 : 50,
          height: isHovering ? 60 : isClicking ? 40 : 50,
          borderColor: isHovering ? '#FFD700' : '#ffffff',
          boxShadow: isHovering
            ? '0 0 20px rgba(255, 215, 0, 0.6)'
            : '0 0 10px rgba(255, 255, 255, 0.3)',
        }}
        animate={{
          width: isHovering ? 60 : isClicking ? 40 : 50,
          height: isHovering ? 60 : isClicking ? 40 : 50,
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      />

      {/* Inner dot */}
      <motion.div
        className="absolute rounded-full mix-blend-difference"
        style={{
          left: cursorXSpring,
          top: cursorYSpring,
          x: '-50%',
          y: '-50%',
          width: isClicking ? 12 : 8,
          height: isClicking ? 12 : 8,
          background: isHovering
            ? 'radial-gradient(circle, #FFD700, #FFA500)'
            : '#ffffff',
        }}
        animate={{
          width: isClicking ? 12 : 8,
          height: isClicking ? 12 : 8,
        }}
        transition={{ type: 'spring', stiffness: 600, damping: 30 }}
      />

      {/* Liquid blob effect */}
      {isHovering && (
        <motion.div
          className="absolute rounded-full"
          style={{
            left: cursorXSpring,
            top: cursorYSpring,
            x: '-50%',
            y: '-50%',
            width: 80,
            height: 80,
            background: 'radial-gradient(circle, rgba(255, 215, 0, 0.2), transparent)',
            filter: 'blur(20px)',
          }}
          initial={{ scale: 0 }}
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
        />
      )}

      {/* Magnetic ripples on click */}
      {isClicking && (
        <>
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full border border-amber-400"
              style={{
                left: cursorXSpring,
                top: cursorYSpring,
                x: '-50%',
                y: '-50%',
                width: 50,
                height: 50,
              }}
              initial={{ scale: 1, opacity: 0.8 }}
              animate={{
                scale: 3,
                opacity: 0,
              }}
              transition={{
                duration: 0.6,
                delay: i * 0.1,
                ease: 'easeOut',
              }}
            />
          ))}
        </>
      )}

      {/* Particle burst on hover */}
      {isHovering && (
        <>
          {[...Array(8)].map((_, i) => {
            const angle = (i * 360) / 8
            const distance = 30

            return (
              <motion.div
                key={i}
                className="absolute w-1 h-1 rounded-full bg-amber-400"
                style={{
                  left: cursorXSpring,
                  top: cursorYSpring,
                }}
                animate={{
                  x: [0, Math.cos((angle * Math.PI) / 180) * distance],
                  y: [0, Math.sin((angle * Math.PI) / 180) * distance],
                  opacity: [0.8, 0],
                  scale: [1, 0],
                }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                  ease: 'easeOut',
                }}
              />
            )
          })}
        </>
      )}
    </div>
  )
}

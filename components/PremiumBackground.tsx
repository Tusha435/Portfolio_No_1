'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

export default function PremiumBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    // Premium gradient mesh with geometric patterns
    class GeometricNode {
      x: number
      y: number
      vx: number
      vy: number
      radius: number
      color: string
      connections: GeometricNode[]

      constructor(x: number, y: number) {
        this.x = x
        this.y = y
        this.vx = (Math.random() - 0.5) * 0.3
        this.vy = (Math.random() - 0.5) * 0.3
        this.radius = Math.random() * 3 + 1
        const colors = [
          'rgba(255, 215, 0, 0.6)',    // Gold
          'rgba(192, 192, 192, 0.6)',  // Silver
          'rgba(205, 127, 50, 0.6)',   // Bronze
          'rgba(138, 43, 226, 0.6)',   // Purple
          'rgba(0, 191, 255, 0.6)',    // Deep Sky Blue
        ]
        this.color = colors[Math.floor(Math.random() * colors.length)]
        this.connections = []
      }

      update() {
        this.x += this.vx
        this.y += this.vy

        if (this.x < 0 || this.x > canvas!.width) this.vx *= -1
        if (this.y < 0 || this.y > canvas!.height) this.vy *= -1

        // Boundary check
        this.x = Math.max(0, Math.min(canvas!.width, this.x))
        this.y = Math.max(0, Math.min(canvas!.height, this.y))
      }

      draw() {
        if (!ctx) return

        // Draw node
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2)
        ctx.fillStyle = this.color
        ctx.fill()

        // Draw glow
        const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.radius * 3)
        gradient.addColorStop(0, this.color)
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)')
        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.radius * 3, 0, Math.PI * 2)
        ctx.fill()
      }

      drawConnections() {
        if (!ctx) return

        this.connections.forEach(node => {
          const dx = node.x - this.x
          const dy = node.y - this.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 150) {
            ctx.beginPath()
            ctx.moveTo(this.x, this.y)
            ctx.lineTo(node.x, node.y)
            ctx.strokeStyle = `rgba(255, 215, 0, ${0.2 * (1 - distance / 150)})`
            ctx.lineWidth = 1
            ctx.stroke()
          }
        })
      }
    }

    // Create premium geometric network
    const nodes: GeometricNode[] = []
    const nodeCount = 80

    for (let i = 0; i < nodeCount; i++) {
      nodes.push(
        new GeometricNode(
          Math.random() * canvas.width,
          Math.random() * canvas.height
        )
      )
    }

    // Connect nodes
    nodes.forEach((node, i) => {
      nodes.slice(i + 1).forEach(otherNode => {
        if (Math.random() > 0.95) {
          node.connections.push(otherNode)
        }
      })
    })

    let animationId: number

    function animate() {
      if (!ctx || !canvas) return

      // Premium dark gradient background
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
      gradient.addColorStop(0, '#0a0a1a')
      gradient.addColorStop(0.5, '#1a0a2e')
      gradient.addColorStop(1, '#16213e')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Draw geometric grid
      ctx.strokeStyle = 'rgba(255, 215, 0, 0.03)'
      ctx.lineWidth = 1
      const gridSize = 60
      for (let i = 0; i < canvas.width; i += gridSize) {
        ctx.beginPath()
        ctx.moveTo(i, 0)
        ctx.lineTo(i, canvas.height)
        ctx.stroke()
      }
      for (let i = 0; i < canvas.height; i += gridSize) {
        ctx.beginPath()
        ctx.moveTo(0, i)
        ctx.lineTo(canvas.width, i)
        ctx.stroke()
      }

      // Update and draw nodes
      nodes.forEach(node => {
        node.update()
        node.drawConnections()
      })
      nodes.forEach(node => node.draw())

      animationId = requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 -z-20"
        style={{ background: 'linear-gradient(135deg, #0a0a1a 0%, #1a0a2e 50%, #16213e 100%)' }}
      />

      {/* Premium overlay effects */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        {/* Radial gradient spotlight */}
        <motion.div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(255, 215, 0, 0.1) 0%, transparent 50%)',
          }}
          animate={{
            background: [
              'radial-gradient(circle at 50% 50%, rgba(255, 215, 0, 0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 60% 40%, rgba(138, 43, 226, 0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 40% 60%, rgba(0, 191, 255, 0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 50% 50%, rgba(255, 215, 0, 0.1) 0%, transparent 50%)',
            ],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        />

        {/* Diagonal lines for depth */}
        <svg className="absolute inset-0 w-full h-full opacity-5">
          <defs>
            <pattern id="diagonals" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="40" y2="40" stroke="rgba(255, 215, 0, 0.5)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#diagonals)" />
        </svg>

        {/* Vignette effect */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle at center, transparent 0%, rgba(10, 10, 26, 0.8) 100%)',
          }}
        />
      </div>
    </>
  )
}

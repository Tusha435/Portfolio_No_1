'use client'

import { motion } from 'framer-motion'
import { Home, Briefcase, Brain, Sparkles, Mail, User, Map, Gamepad2 } from 'lucide-react'

interface Section {
  id: string
  title: string
  icon: typeof Home
  color: string
  position: { x: number; y: number }
  connections: string[]
}

const sections: Section[] = [
  {
    id: 'home',
    title: 'Home',
    icon: Home,
    color: 'from-amber-400 to-yellow-600',
    position: { x: 50, y: 20 },
    connections: ['projects', 'skills'],
  },
  {
    id: 'projects',
    title: 'Projects',
    icon: Briefcase,
    color: 'from-cyan-400 to-blue-600',
    position: { x: 20, y: 50 },
    connections: ['skills', 'experience'],
  },
  {
    id: 'skills',
    title: 'Skills',
    icon: Brain,
    color: 'from-lime-400 to-green-600',
    position: { x: 80, y: 50 },
    connections: ['experience', 'contact'],
  },
  {
    id: 'experience',
    title: 'Experience',
    icon: Sparkles,
    color: 'from-purple-400 to-pink-600',
    position: { x: 35, y: 80 },
    connections: ['contact'],
  },
  {
    id: 'about',
    title: 'About',
    icon: User,
    color: 'from-indigo-400 to-blue-600',
    position: { x: 65, y: 80 },
    connections: ['contact'],
  },
  {
    id: 'contact',
    title: 'Contact',
    icon: Mail,
    color: 'from-rose-400 to-pink-600',
    position: { x: 50, y: 110 },
    connections: [],
  },
  {
    id: 'game',
    title: 'Neural Game',
    icon: Gamepad2,
    color: 'from-fuchsia-400 to-purple-600',
    position: { x: 10, y: 20 },
    connections: [],
  },
]

interface BlueprintHubProps {
  onClose: () => void
  onNavigate: (section: string) => void
}

export default function BlueprintHub({ onClose, onNavigate }: BlueprintHubProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-8 bg-black/80 backdrop-blur-xl"
      onClick={onClose}
    >
      <motion.div
        initial={{ rotateX: -90 }}
        animate={{ rotateX: 0 }}
        className="relative w-full max-w-6xl h-full max-h-[800px]"
        style={{ perspective: '2000px' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Blueprint Title */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="absolute top-0 left-0 right-0 text-center"
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600">
            Portfolio Architecture
          </h2>
          <p className="text-gray-400 mt-2">Interactive System Blueprint</p>
        </motion.div>

        {/* Close Button */}
        <motion.button
          onClick={onClose}
          className="absolute top-4 right-4 px-6 py-3 glass-effect rounded-full font-semibold hover:bg-white/10 transition-all z-10"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          ✕ Close
        </motion.button>

        {/* Blueprint Grid */}
        <div className="relative w-full h-full mt-20">
          {/* Connection Lines */}
          <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 1 }}>
            {sections.map((section) =>
              section.connections.map((targetId) => {
                const target = sections.find((s) => s.id === targetId)
                if (!target) return null

                return (
                  <motion.line
                    key={`${section.id}-${targetId}`}
                    x1={`${section.position.x}%`}
                    y1={`${section.position.y}%`}
                    x2={`${target.position.x}%`}
                    y2={`${target.position.y}%`}
                    stroke="url(#lineGradient)"
                    strokeWidth="2"
                    strokeDasharray="8 4"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.6 }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                  />
                )
              })
            )}
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(255, 215, 0, 0.8)" />
                <stop offset="100%" stopColor="rgba(138, 43, 226, 0.8)" />
              </linearGradient>
            </defs>
          </svg>

          {/* Section Nodes */}
          {sections.map((section, index) => {
            const Icon = section.icon

            return (
              <motion.div
                key={section.id}
                className="absolute"
                style={{
                  left: `${section.position.x}%`,
                  top: `${section.position.y}%`,
                  transform: 'translate(-50%, -50%)',
                  zIndex: 10,
                }}
                initial={{ scale: 0, opacity: 0, rotateY: -180 }}
                animate={{ scale: 1, opacity: 1, rotateY: 0 }}
                transition={{
                  delay: 0.3 + index * 0.1,
                  type: 'spring',
                  stiffness: 200,
                }}
              >
                <motion.button
                  onClick={() => onNavigate(section.id)}
                  className={`relative group`}
                  whileHover={{ scale: 1.2, z: 50 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {/* Outer Ring */}
                  <motion.div
                    className={`w-32 h-32 rounded-full bg-gradient-to-br ${section.color} p-1`}
                    animate={{
                      boxShadow: [
                        `0 0 20px rgba(255, 215, 0, 0.3)`,
                        `0 0 40px rgba(255, 215, 0, 0.6)`,
                        `0 0 20px rgba(255, 215, 0, 0.3)`,
                      ],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    {/* Inner Circle */}
                    <div className="w-full h-full rounded-full bg-dark/95 backdrop-blur-sm flex flex-col items-center justify-center gap-2">
                      <Icon className="text-white" size={32} />
                      <span className="text-white text-sm font-semibold">{section.title}</span>
                    </div>
                  </motion.div>

                  {/* Hover Glow */}
                  <motion.div
                    className={`absolute inset-0 rounded-full bg-gradient-to-br ${section.color} blur-xl opacity-0 group-hover:opacity-60 transition-opacity -z-10`}
                  />

                  {/* Data Lines (decorative) */}
                  <motion.div
                    className="absolute -right-12 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"
                    initial={{ x: -20 }}
                    whileHover={{ x: 0 }}
                  >
                    <div className="flex flex-col gap-1">
                      {[...Array(3)].map((_, i) => (
                        <div
                          key={i}
                          className={`h-0.5 bg-gradient-to-r ${section.color}`}
                          style={{ width: `${40 - i * 8}px` }}
                        />
                      ))}
                    </div>
                  </motion.div>
                </motion.button>

                {/* Node Label */}
                <motion.div
                  className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-3 py-1 glass-effect rounded-full text-xs whitespace-nowrap"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  Click to navigate
                </motion.div>
              </motion.div>
            )
          })}
        </div>

        {/* Blueprint Grid Background */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <svg width="100%" height="100%">
            <defs>
              <pattern
                id="blueprintGrid"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="20" cy="20" r="1" fill="rgba(255, 215, 0, 0.5)" />
                <line x1="0" y1="20" x2="40" y2="20" stroke="rgba(255, 215, 0, 0.2)" strokeWidth="0.5" />
                <line x1="20" y1="0" x2="20" y2="40" stroke="rgba(255, 215, 0, 0.2)" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#blueprintGrid)" />
          </svg>
        </div>

        {/* Legend */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-4 left-4 glass-effect rounded-xl p-4"
        >
          <div className="text-sm space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-amber-400 to-yellow-600" />
              <span className="text-gray-300">Primary Path</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-purple-400 to-pink-600" />
              <span className="text-gray-300">Secondary Path</span>
            </div>
            <div className="flex items-center gap-2">
              <Map size={14} className="text-amber-400" />
              <span className="text-gray-300">Interactive Node</span>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-4 right-4 glass-effect rounded-xl p-4"
        >
          <div className="text-sm space-y-1">
            <div className="text-amber-400 font-bold">System Status</div>
            <div className="text-gray-300">Nodes: {sections.length}</div>
            <div className="text-gray-300">Active: All Systems</div>
            <div className="text-green-400 flex items-center gap-2">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              Online
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

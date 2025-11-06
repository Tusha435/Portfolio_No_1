'use client'

import { motion } from 'framer-motion'
import { Home, Briefcase, Brain, Sparkles, Mail, User, Map, Gamepad2, X } from 'lucide-react'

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
    position: { x: 50, y: 15 },
    connections: ['projects', 'skills'],
  },
  {
    id: 'projects',
    title: 'Projects',
    icon: Briefcase,
    color: 'from-cyan-400 to-blue-600',
    position: { x: 25, y: 40 },
    connections: ['skills', 'experience'],
  },
  {
    id: 'skills',
    title: 'Skills',
    icon: Brain,
    color: 'from-lime-400 to-green-600',
    position: { x: 75, y: 40 },
    connections: ['experience', 'about'],
  },
  {
    id: 'experience',
    title: 'Experience',
    icon: Sparkles,
    color: 'from-purple-400 to-pink-600',
    position: { x: 35, y: 65 },
    connections: ['contact'],
  },
  {
    id: 'about',
    title: 'About',
    icon: User,
    color: 'from-indigo-400 to-blue-600',
    position: { x: 65, y: 65 },
    connections: ['contact'],
  },
  {
    id: 'contact',
    title: 'Contact',
    icon: Mail,
    color: 'from-rose-400 to-pink-600',
    position: { x: 50, y: 90 },
    connections: [],
  },
  {
    id: 'game',
    title: 'Neural Game',
    icon: Gamepad2,
    color: 'from-fuchsia-400 to-purple-600',
    position: { x: 10, y: 15 },
    connections: [],
  },
]

interface ResponsiveBlueprintProps {
  onClose: () => void
  onNavigate: (section: string) => void
}

export default function ResponsiveBlueprint({ onClose, onNavigate }: ResponsiveBlueprintProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 md:p-8 bg-black/90 backdrop-blur-2xl"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, rotateX: -20 }}
        animate={{ scale: 1, rotateX: 0 }}
        exit={{ scale: 0.8, rotateX: 20 }}
        className="relative w-full h-full max-w-6xl max-h-[90vh] flex flex-col"
        style={{ perspective: '2000px' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header - Fixed */}
        <div className="relative z-10 flex-shrink-0 mb-4">
          <motion.div
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 mb-2">
              Portfolio Architecture
            </h2>
            <p className="text-sm sm:text-base text-gray-400">Interactive System Blueprint</p>
          </motion.div>

          {/* Close Button */}
          <motion.button
            onClick={onClose}
            className="absolute top-0 right-0 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center glass-effect rounded-full hover:bg-white/10 transition-all"
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
          >
            <X size={24} className="text-amber-400" />
          </motion.button>
        </div>

        {/* Blueprint Container - Scrollable if needed */}
        <div className="relative flex-1 min-h-0 overflow-hidden rounded-2xl glass-effect p-4 sm:p-6 md:p-8">
          {/* Grid Background */}
          <div className="absolute inset-0 opacity-10">
            <svg width="100%" height="100%">
              <defs>
                <pattern
                  id="blueprintGrid"
                  width="30"
                  height="30"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="15" cy="15" r="1" fill="rgba(251, 191, 36, 0.5)" />
                  <line x1="0" y1="15" x2="30" y2="15" stroke="rgba(251, 191, 36, 0.2)" strokeWidth="0.5" />
                  <line x1="15" y1="0" x2="15" y2="30" stroke="rgba(251, 191, 36, 0.2)" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#blueprintGrid)" />
            </svg>
          </div>

          {/* Nodes Container - Responsive */}
          <div className="relative w-full h-full">
            {/* Connection Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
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
                      animate={{ pathLength: 1, opacity: 0.5 }}
                      transition={{ duration: 1.5, delay: 0.5 }}
                    />
                  )
                })
              )}
              <defs>
                <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgba(251, 191, 36, 0.8)" />
                  <stop offset="100%" stopColor="rgba(251, 191, 36, 0.3)" />
                </linearGradient>
              </defs>
            </svg>

            {/* Section Nodes - Responsive sizing */}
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
                    delay: 0.3 + index * 0.08,
                    type: 'spring',
                    stiffness: 200,
                  }}
                >
                  <motion.button
                    onClick={() => onNavigate(section.id)}
                    className="relative group"
                    whileHover={{ scale: 1.15, z: 50 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {/* Node Circle - Responsive */}
                    <motion.div
                      className={`w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 rounded-full bg-gradient-to-br ${section.color} p-0.5 sm:p-1`}
                      animate={{
                        boxShadow: [
                          `0 0 15px rgba(251, 191, 36, 0.3)`,
                          `0 0 30px rgba(251, 191, 36, 0.5)`,
                          `0 0 15px rgba(251, 191, 36, 0.3)`,
                        ],
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      {/* Inner Circle */}
                      <div className="w-full h-full rounded-full bg-[#0a0a1a] flex flex-col items-center justify-center gap-1 sm:gap-2 border-2 border-white/10">
                        <Icon className="text-white" size={window.innerWidth < 640 ? 24 : window.innerWidth < 768 ? 28 : 32} />
                        <span className="text-white text-xs sm:text-sm font-bold text-center px-1">
                          {section.title}
                        </span>
                      </div>
                    </motion.div>

                    {/* Hover Glow */}
                    <motion.div
                      className={`absolute inset-0 rounded-full bg-gradient-to-br ${section.color} blur-xl opacity-0 group-hover:opacity-50 transition-opacity -z-10`}
                    />
                  </motion.button>

                  {/* Click Hint - Only show on hover */}
                  <motion.div
                    className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 glass-effect rounded-full text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                  >
                    Click to visit
                  </motion.div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Footer Info - Responsive */}
        <div className="flex-shrink-0 mt-4 grid grid-cols-2 gap-2 sm:gap-4">
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="glass-effect rounded-lg p-3 sm:p-4"
          >
            <div className="text-xs sm:text-sm space-y-1">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-amber-400" />
                <span className="text-gray-300 text-xs sm:text-sm">Active Path</span>
              </div>
              <div className="flex items-center gap-2">
                <Map size={12} className="text-amber-400" />
                <span className="text-gray-300 text-xs sm:text-sm">Interactive</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="glass-effect rounded-lg p-3 sm:p-4"
          >
            <div className="text-xs sm:text-sm space-y-1">
              <div className="text-amber-400 font-bold">System Status</div>
              <div className="text-gray-300">Nodes: {sections.length}</div>
              <div className="text-green-400 flex items-center gap-2">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-xs sm:text-sm">Online</span>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  )
}

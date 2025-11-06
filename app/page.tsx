'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import RevolutionaryFlowerMenu from '@/components/RevolutionaryFlowerMenu'
import BlueprintHub from '@/components/BlueprintHub'
import HomePage from '@/components/HomePage'
import ProjectsPage from '@/components/ProjectsPage'
import SkillsPage from '@/components/SkillsPage'
import ExperiencePage from '@/components/ExperiencePage'
import ContactPage from '@/components/ContactPage'
import NeuralGame from '@/components/NeuralGame'
import LiquidCursor from '@/components/LiquidCursor'
import PremiumBackground from '@/components/PremiumBackground'
import SmoothScroll from '@/components/SmoothScroll'

export default function Home() {
  const [currentPage, setCurrentPage] = useState<string | null>(null)
  const [showBlueprint, setShowBlueprint] = useState(false)
  const [transitionColor, setTransitionColor] = useState('')
  const [isTransitioning, setIsTransitioning] = useState(false)

  const handleNavigate = (page: string, color: string) => {
    setIsTransitioning(true)
    setTransitionColor(color)

    setTimeout(() => {
      setCurrentPage(page)
      setIsTransitioning(false)
    }, 1200)
  }

  const handleBack = () => {
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentPage(null)
      setIsTransitioning(false)
    }, 600)
  }

  const handleBlueprintNavigate = (section: string) => {
    setShowBlueprint(false)
    const colorMap: Record<string, string> = {
      home: 'from-amber-400 to-yellow-600',
      projects: 'from-cyan-400 to-blue-500',
      skills: 'from-lime-400 to-green-500',
      experience: 'from-purple-400 to-pink-500',
      about: 'from-indigo-400 to-blue-600',
      contact: 'from-rose-400 to-pink-500',
      game: 'from-fuchsia-400 to-purple-600',
    }
    handleNavigate(section, colorMap[section] || 'from-amber-400 to-yellow-600')
  }

  return (
    <SmoothScroll>
      <LiquidCursor />
      <PremiumBackground />

      <main className="relative min-h-screen text-white overflow-hidden">
        {/* Liquid Transition Overlay */}
        <AnimatePresence>
          {isTransitioning && (
            <>
              {/* Multiple expanding circles for liquid effect */}
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0, x: '-50%', y: '-50%' }}
                  animate={{ scale: 10 }}
                  exit={{ scale: 0 }}
                  transition={{
                    duration: 1.2,
                    delay: i * 0.05,
                    ease: [0.76, 0, 0.24, 1],
                  }}
                  className={`fixed left-1/2 top-1/2 w-32 h-32 rounded-full bg-gradient-to-br ${transitionColor} z-[100]`}
                  style={{
                    filter: `blur(${i * 10}px)`,
                  }}
                />
              ))}
            </>
          )}
        </AnimatePresence>

        {/* Flower Menu */}
        <AnimatePresence>
          {!currentPage && !isTransitioning && !showBlueprint && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="fixed inset-0 z-50"
            >
              <RevolutionaryFlowerMenu
                onNavigate={handleNavigate}
                onShowBlueprint={() => setShowBlueprint(true)}
              />

              {/* Welcome Text */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.8 }}
                className="absolute bottom-32 left-0 right-0 text-center pointer-events-none"
              >
                <motion.h1
                  className="text-5xl md:text-7xl font-display font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600"
                  animate={{
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                  }}
                  transition={{ duration: 5, repeat: Infinity }}
                  style={{ backgroundSize: '200% auto' }}
                >
                  The Neural Architect
                </motion.h1>
                <p className="text-xl md:text-2xl text-gray-300 mb-4">
                  Data Science & AI Engineering Portfolio
                </p>
                <motion.p
                  className="text-base text-gray-400"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  Click any petal to explore • Center for blueprint
                </motion.p>
              </motion.div>

              {/* Floating skill tags */}
              <div className="absolute inset-0 pointer-events-none">
                {['PyTorch', 'TensorFlow', 'OpenCV', 'BERT', 'Neural Networks'].map((skill, i) => (
                  <motion.div
                    key={skill}
                    className="absolute px-4 py-2 glass-effect rounded-full text-sm font-semibold"
                    style={{
                      left: `${20 + i * 15}%`,
                      top: `${30 + (i % 2) * 40}%`,
                    }}
                    animate={{
                      y: [0, -20, 0],
                      opacity: [0.6, 1, 0.6],
                    }}
                    transition={{
                      duration: 3 + i,
                      repeat: Infinity,
                      delay: i * 0.5,
                    }}
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Blueprint Hub */}
        <AnimatePresence>
          {showBlueprint && (
            <BlueprintHub
              onClose={() => setShowBlueprint(false)}
              onNavigate={handleBlueprintNavigate}
            />
          )}
        </AnimatePresence>

        {/* Page Content */}
        <AnimatePresence mode="wait">
          {currentPage && !isTransitioning && (
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, scale: 0.95, rotateX: -10 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.95, rotateX: 10 }}
              transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
              style={{ perspective: '2000px' }}
            >
              {currentPage === 'home' && <HomePage onBack={handleBack} />}
              {currentPage === 'projects' && <ProjectsPage onBack={handleBack} />}
              {currentPage === 'skills' && <SkillsPage onBack={handleBack} />}
              {currentPage === 'experience' && <ExperiencePage onBack={handleBack} />}
              {currentPage === 'about' && <HomePage onBack={handleBack} />}
              {currentPage === 'contact' && <ContactPage onBack={handleBack} />}
              {currentPage === 'game' && <NeuralGame onBack={handleBack} />}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Loading indicator */}
        {isTransitioning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 glass-effect px-6 py-3 rounded-full z-[110]"
          >
            <div className="flex items-center gap-3">
              <motion.div
                className="w-3 h-3 rounded-full bg-amber-400"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
              <span className="text-sm font-semibold">Entering Neural Pathway...</span>
            </div>
          </motion.div>
        )}
      </main>
    </SmoothScroll>
  )
}

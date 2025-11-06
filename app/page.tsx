'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import CleanFlowerMenu from '@/components/CleanFlowerMenu'
import ResponsiveBlueprint from '@/components/ResponsiveBlueprint'
import HomePage from '@/components/HomePage'
import ProjectsPage from '@/components/ProjectsPage'
import SkillsPage from '@/components/SkillsPage'
import ExperiencePage from '@/components/ExperiencePage'
import ContactPage from '@/components/ContactPage'
import NeuralGame from '@/components/NeuralGame'
import UltimateCursor from '@/components/UltimateCursor'
import PremiumBackground from '@/components/PremiumBackground'
import TransformerTransition from '@/components/TransformerTransition'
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
    }, 1800)
  }

  const handleBack = () => {
    setIsTransitioning(true)
    setTransitionColor('from-amber-400 to-yellow-600')

    setTimeout(() => {
      setCurrentPage(null)
      setIsTransitioning(false)
    }, 1000)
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
      <UltimateCursor />
      <PremiumBackground />

      <main className="relative min-h-screen text-white overflow-hidden">
        {/* TRANSFORMER-LEVEL TRANSITION */}
        <TransformerTransition isActive={isTransitioning} color={transitionColor} />

        {/* Clean Flower Menu */}
        <AnimatePresence>
          {!currentPage && !isTransitioning && !showBlueprint && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="fixed inset-0 z-50"
            >
              <CleanFlowerMenu
                onNavigate={handleNavigate}
                onShowBlueprint={() => setShowBlueprint(true)}
              />

              {/* Welcome Text - CLEAN & READABLE */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="absolute bottom-24 left-0 right-0 text-center pointer-events-none px-4"
              >
                <motion.h1
                  className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-black mb-4"
                  style={{
                    textShadow: '0 0 40px rgba(251, 191, 36, 0.8), 0 0 80px rgba(251, 191, 36, 0.4)',
                  }}
                  animate={{
                    textShadow: [
                      '0 0 40px rgba(251, 191, 36, 0.8), 0 0 80px rgba(251, 191, 36, 0.4)',
                      '0 0 60px rgba(251, 191, 36, 1), 0 0 120px rgba(251, 191, 36, 0.6)',
                      '0 0 40px rgba(251, 191, 36, 0.8), 0 0 80px rgba(251, 191, 36, 0.4)',
                    ],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600">
                    THE NEURAL ARCHITECT
                  </span>
                </motion.h1>

                <p className="text-xl sm:text-2xl md:text-3xl text-white mb-4 font-bold drop-shadow-[0_2px_20px_rgba(0,0,0,0.9)]">
                  Data Science & AI Engineering Portfolio
                </p>

                <motion.p
                  className="text-base sm:text-lg text-gray-200 font-semibold drop-shadow-[0_2px_15px_rgba(0,0,0,0.9)]"
                  animate={{ opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                >
                  Click any petal to explore • Center for blueprint • Right for game
                </motion.p>
              </motion.div>

              {/* Floating Tech Tags - CLEAN */}
              <div className="absolute inset-0 pointer-events-none px-4">
                {[
                  { text: 'PyTorch', left: '10%', top: '25%' },
                  { text: 'TensorFlow', left: '85%', top: '30%' },
                  { text: 'OpenCV', left: '15%', top: '70%' },
                  { text: 'BERT', left: '80%', top: '65%' },
                  { text: 'Neural Networks', left: '50%', top: '10%' },
                ].map((tag, i) => (
                  <motion.div
                    key={tag.text}
                    className="absolute px-4 py-2 glass-effect rounded-full text-sm font-bold border-2 border-white/20"
                    style={{
                      left: tag.left,
                      top: tag.top,
                      textShadow: '0 2px 10px rgba(0, 0, 0, 0.9)',
                    }}
                    animate={{
                      y: [0, -25, 0],
                      opacity: [0.7, 1, 0.7],
                    }}
                    transition={{
                      duration: 4 + i,
                      repeat: Infinity,
                      delay: i * 0.5,
                      ease: 'easeInOut',
                    }}
                  >
                    {tag.text}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Responsive Blueprint Hub */}
        <AnimatePresence>
          {showBlueprint && (
            <ResponsiveBlueprint
              onClose={() => setShowBlueprint(false)}
              onNavigate={handleBlueprintNavigate}
            />
          )}
        </AnimatePresence>

        {/* Page Content with 3D Transforms */}
        <AnimatePresence mode="wait">
          {currentPage && !isTransitioning && (
            <motion.div
              key={currentPage}
              initial={{
                opacity: 0,
                scale: 0.8,
                rotateX: -30,
                rotateY: 30,
                z: -500,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                rotateX: 0,
                rotateY: 0,
                z: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.8,
                rotateX: 30,
                rotateY: -30,
                z: -500,
              }}
              transition={{
                duration: 0.8,
                ease: [0.76, 0, 0.24, 1],
              }}
              style={{
                perspective: '3000px',
                transformStyle: 'preserve-3d',
              }}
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

      </main>
    </SmoothScroll>
  )
}

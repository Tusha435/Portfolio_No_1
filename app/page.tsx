'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import FlowerMenu from '@/components/FlowerMenu'
import HomePage from '@/components/HomePage'
import ProjectsPage from '@/components/ProjectsPage'
import SkillsPage from '@/components/SkillsPage'
import ExperiencePage from '@/components/ExperiencePage'
import ContactPage from '@/components/ContactPage'
import CustomCursor from '@/components/CustomCursor'
import SmoothScroll from '@/components/SmoothScroll'

export default function Home() {
  const [currentPage, setCurrentPage] = useState<string | null>(null)
  const [transitionColor, setTransitionColor] = useState('')
  const [isTransitioning, setIsTransitioning] = useState(false)

  const handleNavigate = (page: string, color: string) => {
    setIsTransitioning(true)
    setTransitionColor(color)

    setTimeout(() => {
      setCurrentPage(page)
      setIsTransitioning(false)
    }, 1000)
  }

  const handleBack = () => {
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentPage(null)
      setIsTransitioning(false)
    }, 600)
  }

  return (
    <SmoothScroll>
      <CustomCursor />

      <main className="relative min-h-screen bg-dark text-white overflow-hidden">
        {/* Transition Overlay */}
        <AnimatePresence>
          {isTransitioning && (
            <motion.div
              initial={{ scale: 0, borderRadius: '50%' }}
              animate={{ scale: 3, borderRadius: '0%' }}
              exit={{ scale: 0, borderRadius: '50%' }}
              transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
              className={`fixed inset-0 z-[100] bg-gradient-to-br ${transitionColor}`}
              style={{
                transformOrigin: 'center center',
              }}
            />
          )}
        </AnimatePresence>

        {/* Flower Menu - Shown when no page is selected */}
        <AnimatePresence>
          {!currentPage && !isTransitioning && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="fixed inset-0 z-50"
            >
              <FlowerMenu onNavigate={handleNavigate} />

              {/* Welcome Text */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="absolute bottom-20 left-0 right-0 text-center pointer-events-none"
              >
                <h1 className="text-4xl md:text-6xl font-display font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 via-purple-400 to-cyan-400">
                  Welcome to My Portfolio
                </h1>
                <p className="text-xl text-gray-400">
                  Click any petal to explore
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Page Content */}
        <AnimatePresence mode="wait">
          {currentPage && !isTransitioning && (
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
            >
              {currentPage === 'home' && <HomePage onBack={handleBack} />}
              {currentPage === 'projects' && <ProjectsPage onBack={handleBack} />}
              {currentPage === 'skills' && <SkillsPage onBack={handleBack} />}
              {currentPage === 'experience' && <ExperiencePage onBack={handleBack} />}
              {currentPage === 'about' && <HomePage onBack={handleBack} />}
              {currentPage === 'contact' && <ContactPage onBack={handleBack} />}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Animated Background (Always visible) */}
        <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
          {/* Grid Pattern */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(150, 150, 255, 0.15) 1px, transparent 0)',
              backgroundSize: '50px 50px',
            }}
          />

          {/* Floating Orbs */}
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-96 h-96 rounded-full blur-3xl"
              style={{
                background: `radial-gradient(circle, ${
                  ['rgba(217, 70, 239, 0.15)', 'rgba(6, 182, 212, 0.15)', 'rgba(132, 204, 22, 0.15)', 'rgba(251, 113, 133, 0.15)', 'rgba(59, 130, 246, 0.15)'][i]
                }, transparent)`,
                left: `${(i * 25) % 100}%`,
                top: `${(i * 37) % 100}%`,
              }}
              animate={{
                x: [0, 100, -50, 0],
                y: [0, -100, 50, 0],
                scale: [1, 1.2, 0.8, 1],
              }}
              transition={{
                duration: 20 + i * 5,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          ))}
        </div>
      </main>
    </SmoothScroll>
  )
}

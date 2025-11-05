'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Lightbulb, Search, Layers, Rocket } from 'lucide-react'

const processSteps = [
  {
    id: 1,
    icon: Lightbulb,
    title: 'Problem',
    description: 'Identify challenges and opportunities',
    details:
      'Every great solution starts with understanding the problem deeply. I analyze user needs, market gaps, and technical constraints.',
    color: 'from-yellow-500 to-orange-500',
  },
  {
    id: 2,
    icon: Search,
    title: 'Research',
    description: 'Deep dive into data and patterns',
    details:
      'Leveraging data science and user research to uncover insights. I explore existing solutions, technologies, and best practices.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 3,
    icon: Layers,
    title: 'Prototype',
    description: 'Build, iterate, and refine',
    details:
      'Rapid prototyping with modern tools. Testing assumptions, gathering feedback, and iterating quickly to find the best solution.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: 4,
    icon: Rocket,
    title: 'Solution',
    description: 'Ship polished, impactful products',
    details:
      'Delivering production-ready solutions with clean code, stunning UI, and measurable business impact.',
    color: 'from-green-500 to-emerald-500',
  },
]

export default function Process() {
  const [activeStep, setActiveStep] = useState(0)
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  useEffect(() => {
    if (inView) {
      const interval = setInterval(() => {
        setActiveStep((prev) => (prev + 1) % processSteps.length)
      }, 3000)
      return () => clearInterval(interval)
    }
  }, [inView])

  return (
    <section id="process" className="py-32 relative overflow-hidden" ref={ref}>
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark-lighter to-dark opacity-50" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 text-gradient">
            The Process
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Watch ideas evolve from spark to solution through my iterative
            creative process
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-6xl mx-auto">
          {/* Connection Line */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent hidden md:block" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4">
            {processSteps.map((step, index) => {
              const Icon = step.icon
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.2 }}
                  className="relative"
                >
                  <motion.button
                    onClick={() => setActiveStep(index)}
                    className={`w-full p-6 rounded-xl transition-all duration-300 ${
                      activeStep === index
                        ? 'glass-effect glow-effect scale-105'
                        : 'glass-effect hover:bg-white/5'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {/* Icon */}
                    <motion.div
                      className={`w-16 h-16 rounded-full bg-gradient-to-r ${step.color} flex items-center justify-center mx-auto mb-4`}
                      animate={
                        activeStep === index
                          ? {
                              rotate: 360,
                              scale: [1, 1.2, 1],
                            }
                          : {}
                      }
                      transition={{ duration: 0.5 }}
                    >
                      <Icon className="text-white" size={32} />
                    </motion.div>

                    {/* Title */}
                    <h3 className="text-xl font-display font-bold mb-2">
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-gray-400">{step.description}</p>

                    {/* Step Number */}
                    <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-sm font-bold">
                      {step.id}
                    </div>
                  </motion.button>
                </motion.div>
              )
            })}
          </div>

          {/* Details Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="mt-12 p-8 glass-effect rounded-xl max-w-3xl mx-auto"
            >
              <h4 className="text-2xl font-display font-bold mb-4 text-gradient">
                {processSteps[activeStep].title} Phase
              </h4>
              <p className="text-gray-300 text-lg leading-relaxed">
                {processSteps[activeStep].details}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Decorative Elements */}
        <motion.div
          className="absolute top-10 right-10 w-32 h-32 rounded-full bg-primary/10 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-10 left-10 w-40 h-40 rounded-full bg-secondary/10 blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.5, 0.3, 0.5],
          }}
          transition={{ duration: 5, repeat: Infinity }}
        />
      </div>
    </section>
  )
}

'use client'

import { motion } from 'framer-motion'
import { Lightbulb, Search, Layers, Rocket, Target, Zap } from 'lucide-react'

const experiences = [
  {
    id: 1,
    role: 'Senior ML Engineer',
    company: 'TechCorp AI',
    period: '2023 - Present',
    description: 'Leading ML initiatives, building production systems',
    achievements: [
      'Built real-time object detection system (95% mAP)',
      'Reduced model inference time by 60%',
      'Led team of 5 ML engineers',
    ],
    gradient: 'from-purple-500 to-pink-600',
    icon: Rocket,
  },
  {
    id: 2,
    role: 'Data Scientist',
    company: 'DataVision Inc',
    period: '2021 - 2023',
    description: 'Developed predictive models and analytics solutions',
    achievements: [
      'Created recommendation system (92% precision)',
      'Improved customer retention by 40%',
      'Published 3 research papers',
    ],
    gradient: 'from-cyan-400 to-blue-500',
    icon: Target,
  },
  {
    id: 3,
    role: 'Junior ML Engineer',
    company: 'AI Innovations',
    period: '2020 - 2021',
    description: 'Built NLP models and data pipelines',
    achievements: [
      'Developed sentiment analysis tool (94% F1)',
      'Automated data processing pipeline',
      'Trained 20+ ML models',
    ],
    gradient: 'from-lime-400 to-green-500',
    icon: Zap,
  },
]

const process = [
  {
    icon: Lightbulb,
    title: 'Problem Definition',
    description: 'Understanding business goals and translating them into ML problems',
    color: 'from-yellow-400 to-orange-500',
  },
  {
    icon: Search,
    title: 'Data Exploration',
    description: 'Analyzing datasets, identifying patterns, and feature engineering',
    color: 'from-blue-400 to-cyan-500',
  },
  {
    icon: Layers,
    title: 'Model Development',
    description: 'Building, training, and optimizing ML models',
    color: 'from-purple-400 to-pink-500',
  },
  {
    icon: Rocket,
    title: 'Deployment & Monitoring',
    description: 'Shipping models to production and continuous improvement',
    color: 'from-green-400 to-emerald-500',
  },
]

interface ExperiencePageProps {
  onBack: () => void
}

export default function ExperiencePage({ onBack }: ExperiencePageProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen py-20 px-6 relative overflow-hidden"
    >
      {/* Back Button */}
      <motion.button
        onClick={onBack}
        className="fixed top-8 left-8 z-50 px-6 py-3 glass-effect rounded-full font-semibold hover:bg-white/10 transition-all"
        whileHover={{ scale: 1.05, x: -5 }}
        whileTap={{ scale: 0.95 }}
      >
        ← Back to Menu
      </motion.button>

      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-pink-500 to-purple-600">
            Experience & Process
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            My journey in data science and the systematic approach I use to solve complex ML challenges
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="mb-20">
          <h2 className="text-3xl font-display font-bold mb-12 text-center">Professional Journey</h2>
          <div className="space-y-8">
            {experiences.map((exp, index) => {
              const Icon = exp.icon
              return (
                <motion.div
                  key={exp.id}
                  initial={{ x: index % 2 === 0 ? -100 : 100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3 + index * 0.2 }}
                  className="relative"
                >
                  <div className="flex items-start gap-6">
                    {/* Icon */}
                    <motion.div
                      className={`w-16 h-16 rounded-full bg-gradient-to-br ${exp.gradient} flex items-center justify-center flex-shrink-0`}
                      whileHover={{ scale: 1.2, rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Icon className="text-white" size={28} />
                    </motion.div>

                    {/* Content */}
                    <div className="flex-1 glass-effect rounded-xl p-6 hover:shadow-xl transition-all">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className={`text-2xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r ${exp.gradient}`}>
                            {exp.role}
                          </h3>
                          <p className="text-lg text-gray-300">{exp.company}</p>
                        </div>
                        <span className="px-4 py-1 bg-white/10 rounded-full text-sm">
                          {exp.period}
                        </span>
                      </div>

                      <p className="text-gray-400 mb-4">{exp.description}</p>

                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className={`text-transparent bg-clip-text bg-gradient-to-r ${exp.gradient}`}>
                              ✦
                            </span>
                            <span className="text-gray-300">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Connecting Line */}
                  {index < experiences.length - 1 && (
                    <div className="absolute left-8 top-20 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 to-transparent h-16" />
                  )}
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* ML Process */}
        <div>
          <h2 className="text-3xl font-display font-bold mb-12 text-center">My ML Development Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((step, index) => {
              const Icon = step.icon
              return (
                <motion.div
                  key={step.title}
                  initial={{ y: 50, opacity: 0, scale: 0.8 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  transition={{
                    delay: 1 + index * 0.15,
                    type: 'spring',
                    stiffness: 200,
                  }}
                  whileHover={{ scale: 1.05, y: -10 }}
                  className="glass-effect rounded-xl p-6 text-center relative overflow-hidden"
                >
                  {/* Background Gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-0 hover:opacity-10 transition-opacity`} />

                  {/* Step Number */}
                  <div className={`absolute top-4 right-4 w-8 h-8 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center text-white font-bold text-sm`}>
                    {index + 1}
                  </div>

                  {/* Icon */}
                  <motion.div
                    className={`w-16 h-16 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center mx-auto mb-4`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Icon className="text-white" size={28} />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-lg font-display font-bold mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-400">{step.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Background Animation */}
      <div className="absolute inset-0 -z-10 opacity-30">
        <motion.div
          className="absolute top-20 left-20 w-64 h-64 bg-purple-500 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 5, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-64 h-64 bg-cyan-500 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.5, 0.3, 0.5],
          }}
          transition={{ duration: 6, repeat: Infinity }}
        />
      </div>
    </motion.div>
  )
}

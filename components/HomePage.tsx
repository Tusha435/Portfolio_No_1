'use client'

import { motion } from 'framer-motion'
import { Download, Sparkles, Code, Brain, Rocket } from 'lucide-react'

interface HomePageProps {
  onBack: () => void
}

export default function HomePage({ onBack }: HomePageProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden"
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text Content */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <motion.div
              className="inline-block px-4 py-2 glass-effect rounded-full mb-6"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-cyan-400">
                ✨ Available for Opportunities
              </span>
            </motion.div>

            <h1 className="text-6xl md:text-8xl font-display font-bold mb-6">
              <motion.span
                className="block text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 via-purple-500 to-cyan-500"
                animate={{
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{ duration: 5, repeat: Infinity }}
                style={{ backgroundSize: '200% auto' }}
              >
                Data Science
              </motion.span>
              <motion.span
                className="block mt-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                & AI Engineer
              </motion.span>
            </h1>

            <p className="text-xl text-gray-400 mb-8 leading-relaxed">
              Transforming data into actionable insights using cutting-edge machine learning,
              deep learning, and artificial intelligence. Specialized in building scalable
              ML systems that drive real business impact.
            </p>

            {/* Key Points */}
            <div className="space-y-4 mb-8">
              {[
                { icon: Brain, text: 'Deep Learning & Neural Networks Expert' },
                { icon: Code, text: 'Production-Ready ML Systems' },
                { icon: Rocket, text: '95%+ Model Accuracy Achieved' },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-3"
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-fuchsia-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                    <item.icon size={20} className="text-white" />
                  </div>
                  <span className="text-gray-300">{item.text}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <motion.a
                href="#projects"
                className="px-8 py-4 bg-gradient-to-r from-fuchsia-500 to-cyan-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-fuchsia-500/50 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Projects
              </motion.a>
              <motion.button
                className="px-8 py-4 glass-effect rounded-lg font-semibold hover:bg-white/10 transition-all flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Download size={20} />
                Download Resume
              </motion.button>
            </div>
          </motion.div>

          {/* Right Side - 3D Visual */}
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="relative"
          >
            {/* Floating Cards */}
            <div className="relative h-96">
              {[
                { title: 'PyTorch', gradient: 'from-orange-500 to-red-600', delay: 0 },
                { title: 'TensorFlow', gradient: 'from-blue-500 to-cyan-600', delay: 0.2 },
                { title: 'Scikit-learn', gradient: 'from-lime-500 to-green-600', delay: 0.4 },
              ].map((card, index) => (
                <motion.div
                  key={card.title}
                  className={`absolute left-1/2 top-1/2 w-48 h-32 -ml-24 -mt-16 glass-effect rounded-xl flex items-center justify-center font-display font-bold text-2xl`}
                  animate={{
                    y: [0, -20, 0],
                    rotate: [index * 10 - 10, index * 10 - 5, index * 10 - 10],
                    x: [0, index * 30 - 30, 0],
                  }}
                  transition={{
                    duration: 3 + index * 0.5,
                    repeat: Infinity,
                    delay: card.delay,
                  }}
                  style={{
                    zIndex: 10 - index,
                  }}
                >
                  <span className={`text-transparent bg-clip-text bg-gradient-to-r ${card.gradient}`}>
                    {card.title}
                  </span>
                  <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-10 rounded-xl`} />
                </motion.div>
              ))}

              {/* Center Glow */}
              <motion.div
                className="absolute left-1/2 top-1/2 w-64 h-64 -ml-32 -mt-32 bg-gradient-to-r from-fuchsia-500 to-cyan-500 rounded-full blur-3xl opacity-30"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{ duration: 4, repeat: Infinity }}
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-fuchsia-500 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [0, 1.5, 0],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
    </motion.div>
  )
}

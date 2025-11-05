'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Github, ExternalLink, Play, Eye, TrendingUp, Zap } from 'lucide-react'

const aiProjects = [
  {
    id: 1,
    title: 'Real-Time Object Detection System',
    description:
      'Advanced computer vision system using YOLO v8 for real-time object detection with 95% accuracy across 80+ object classes.',
    image: 'https://images.unsplash.com/photo-1555255707-c07966088b7b?w=800&q=80',
    techStack: ['PyTorch', 'YOLOv8', 'OpenCV', 'CUDA', 'FastAPI', 'Docker'],
    metrics: {
      fps: '60 FPS',
      accuracy: '95% mAP',
      latency: '<50ms',
    },
    gradient: 'from-purple-500 via-pink-500 to-red-500',
    icon: Eye,
    github: '#',
    demo: '#',
    frameStyle: 'hexagon',
  },
  {
    id: 2,
    title: 'NLP Sentiment Analysis Dashboard',
    description:
      'Transformer-based sentiment analysis engine processing 10K+ reviews per minute using BERT and custom neural architectures.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    techStack: ['Transformers', 'BERT', 'Hugging Face', 'PyTorch', 'Streamlit', 'NLTK'],
    metrics: {
      accuracy: '94% F1',
      speed: '10K/min',
      languages: '15+',
    },
    gradient: 'from-cyan-400 via-blue-500 to-purple-600',
    icon: TrendingUp,
    github: '#',
    demo: '#',
    frameStyle: 'circle',
  },
  {
    id: 3,
    title: 'Predictive Analytics ML Platform',
    description:
      'End-to-end machine learning platform for time series forecasting with automated feature engineering and model selection.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    techStack: ['TensorFlow', 'XGBoost', 'Prophet', 'Pandas', 'MLflow', 'AWS SageMaker'],
    metrics: {
      accuracy: '89% RMSE',
      features: '100+ Auto',
      models: '12 Types',
    },
    gradient: 'from-lime-400 via-green-500 to-emerald-600',
    icon: TrendingUp,
    github: '#',
    demo: '#',
    frameStyle: 'diamond',
  },
  {
    id: 4,
    title: 'Deep Learning Image Classifier',
    description:
      'ResNet-based image classification system trained on 1M+ images with transfer learning and data augmentation techniques.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80',
    techStack: ['PyTorch', 'ResNet', 'Albumentations', 'TensorBoard', 'Weights & Biases'],
    metrics: {
      accuracy: '98% Top-5',
      classes: '1000+',
      params: '25M',
    },
    gradient: 'from-rose-400 via-pink-500 to-purple-600',
    icon: Eye,
    github: '#',
    demo: '#',
    frameStyle: 'octagon',
  },
  {
    id: 5,
    title: 'Time Series Forecasting Engine',
    description:
      'LSTM and GRU-based forecasting system for financial markets with attention mechanisms and ensemble predictions.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80',
    techStack: ['PyTorch', 'LSTM', 'GRU', 'Attention', 'NumPy', 'Plotly', 'Redis'],
    metrics: {
      accuracy: '85% MAPE',
      latency: '<100ms',
      features: '50+ Tech',
    },
    gradient: 'from-blue-400 via-indigo-500 to-purple-600',
    icon: TrendingUp,
    github: '#',
    demo: '#',
    frameStyle: 'pentagon',
  },
  {
    id: 6,
    title: 'AI-Powered Recommendation System',
    description:
      'Collaborative filtering recommendation engine using deep learning embeddings and neural collaborative filtering.',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80',
    techStack: ['TensorFlow', 'Keras', 'Surprise', 'FastAPI', 'MongoDB', 'Elasticsearch'],
    metrics: {
      precision: '92% P@10',
      users: '1M+ Active',
      recs: 'Real-time',
    },
    gradient: 'from-pink-400 via-rose-500 to-orange-500',
    icon: Zap,
    github: '#',
    demo: '#',
    frameStyle: 'star',
  },
]

const frameStyles = {
  hexagon: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
  circle: 'circle(50%)',
  diamond: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
  octagon: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)',
  pentagon: 'polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)',
  star: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)',
}

interface ProjectsPageProps {
  onBack: () => void
}

export default function ProjectsPage({ onBack }: ProjectsPageProps) {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)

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

      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
            AI & ML Projects
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Cutting-edge machine learning and AI solutions powered by deep learning,
            computer vision, and natural language processing
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {aiProjects.map((project, index) => {
            const Icon = project.icon
            const isHovered = hoveredProject === project.id

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
                className="group relative"
              >
                {/* Unique Frame */}
                <motion.div
                  className="relative overflow-hidden"
                  animate={{
                    scale: isHovered ? 1.05 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Frame Shape */}
                  <div
                    className="relative h-80 overflow-hidden"
                    style={{
                      clipPath: frameStyles[project.frameStyle as keyof typeof frameStyles],
                    }}
                  >
                    {/* Project Image */}
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                      animate={{
                        scale: isHovered ? 1.1 : 1,
                      }}
                      transition={{ duration: 0.3 }}
                    />

                    {/* Gradient Overlay */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-60 mix-blend-overlay`}
                    />

                    {/* Hover Overlay */}
                    <motion.div
                      className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: isHovered ? 1 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="flex gap-4">
                        <motion.a
                          href={project.github}
                          className="p-4 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
                          whileHover={{ scale: 1.2, rotate: 10 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Github size={24} />
                        </motion.a>
                        <motion.a
                          href={project.demo}
                          className="p-4 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
                          whileHover={{ scale: 1.2, rotate: -10 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Play size={24} />
                        </motion.a>
                      </div>
                    </motion.div>

                    {/* Icon Badge */}
                    <div className={`absolute top-4 right-4 p-3 rounded-full bg-gradient-to-br ${project.gradient}`}>
                      <Icon className="text-white" size={24} />
                    </div>
                  </div>

                  {/* Glow Effect */}
                  {isHovered && (
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${project.gradient} blur-2xl opacity-50 -z-10`}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1.2, opacity: 0.5 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </motion.div>

                {/* Content Card */}
                <motion.div
                  className="mt-6 p-6 glass-effect rounded-xl"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 + 0.2 }}
                >
                  <h3 className="text-xl font-display font-bold mb-3 text-transparent bg-clip-text bg-gradient-to-r ${project.gradient}">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Metrics */}
                  <div className="grid grid-cols-3 gap-3 mb-4 p-3 bg-white/5 rounded-lg">
                    {Object.entries(project.metrics).map(([key, value]) => (
                      <div key={key} className="text-center">
                        <p className="text-xs text-gray-500 uppercase">{key}</p>
                        <p className={`text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r ${project.gradient}`}>
                          {value}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs bg-white/5 hover:bg-white/10 rounded border border-white/10 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-cyan-500/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
    </motion.div>
  )
}

'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ExternalLink, Github, Play } from 'lucide-react'

const projects = [
  {
    id: 1,
    title: 'AI-Powered Analytics Dashboard',
    category: 'Data Science',
    description:
      'Real-time analytics platform using machine learning for predictive insights. Built with React, Python, and TensorFlow.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    tags: ['React', 'Python', 'TensorFlow', 'PostgreSQL'],
    metrics: { impact: '40% faster insights', users: '10K+', performance: '99.9% uptime' },
    github: '#',
    demo: '#',
  },
  {
    id: 2,
    title: 'E-Commerce Platform Redesign',
    category: 'Web Development',
    description:
      'Complete overhaul of legacy e-commerce platform with modern UX and 3D product visualization.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    tags: ['Next.js', 'Three.js', 'Stripe', 'Framer Motion'],
    metrics: { impact: '60% conversion increase', users: '50K+', performance: 'A+ Lighthouse' },
    github: '#',
    demo: '#',
  },
  {
    id: 3,
    title: 'Real-Time Collaboration Tool',
    category: 'Full Stack',
    description:
      'WebRTC-based collaboration platform with live editing, video chat, and AI assistance.',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80',
    tags: ['WebRTC', 'Socket.io', 'Node.js', 'MongoDB'],
    metrics: { impact: 'Used by 25 teams', users: '5K+', performance: '<100ms latency' },
    github: '#',
    demo: '#',
  },
  {
    id: 4,
    title: 'Smart Health Tracker',
    category: 'Mobile App',
    description:
      'Cross-platform health tracking app with ML-based recommendations and wearable integration.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80',
    tags: ['React Native', 'Firebase', 'HealthKit', 'ML Kit'],
    metrics: { impact: '4.8 star rating', users: '100K+ downloads', performance: '95% retention' },
    github: '#',
    demo: '#',
  },
]

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  const categories = ['All', ...new Set(projects.map((p) => p.category))]
  const filteredProjects =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section id="projects" className="py-32 relative overflow-hidden" ref={ref}>
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 text-gradient">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-12">
            Real-world solutions with measurable impact and cutting-edge technology
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                  filter === category
                    ? 'bg-primary text-white glow-effect'
                    : 'glass-effect hover:bg-white/10 text-gray-300'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className="group relative glass-effect rounded-xl overflow-hidden hover-lift"
              whileHover={{ scale: 1.02 }}
            >
              {/* Project Image */}
              <div className="relative h-64 overflow-hidden">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent" />

                {/* Hover Overlay */}
                <motion.div
                  className="absolute inset-0 bg-primary/90 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <motion.a
                    href={project.github}
                    className="p-3 bg-white/20 rounded-lg backdrop-blur-sm hover:bg-white/30 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Github size={24} />
                  </motion.a>
                  <motion.a
                    href={project.demo}
                    className="p-3 bg-white/20 rounded-lg backdrop-blur-sm hover:bg-white/30 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <ExternalLink size={24} />
                  </motion.a>
                </motion.div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <span className="text-sm text-primary font-semibold">
                      {project.category}
                    </span>
                    <h3 className="text-2xl font-display font-bold mt-1">
                      {project.title}
                    </h3>
                  </div>
                </div>

                <p className="text-gray-400 mb-4">{project.description}</p>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-4 mb-4 p-4 glass-effect rounded-lg">
                  {Object.entries(project.metrics).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <p className="text-sm text-gray-500 capitalize">{key}</p>
                      <p className="text-primary font-semibold">{value}</p>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

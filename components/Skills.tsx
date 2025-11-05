'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  Code2,
  Database,
  Palette,
  Zap,
  Brain,
  Server,
  Smartphone,
  TrendingUp,
} from 'lucide-react'

const skillCategories = [
  {
    icon: Code2,
    title: 'Frontend Development',
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Three.js'],
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Server,
    title: 'Backend Development',
    skills: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'GraphQL', 'REST APIs'],
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: Brain,
    title: 'Data Science & ML',
    skills: ['TensorFlow', 'PyTorch', 'Pandas', 'Scikit-learn', 'Data Visualization'],
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    skills: ['Figma', 'Adobe XD', 'Prototyping', 'User Research', 'Design Systems'],
    color: 'from-pink-500 to-rose-500',
  },
  {
    icon: Smartphone,
    title: 'Mobile Development',
    skills: ['React Native', 'Flutter', 'iOS', 'Android', 'Cross-platform'],
    color: 'from-orange-500 to-amber-500',
  },
  {
    icon: Zap,
    title: 'Performance & DevOps',
    skills: ['Docker', 'AWS', 'CI/CD', 'Webpack', 'Optimization', 'Monitoring'],
    color: 'from-yellow-500 to-orange-500',
  },
  {
    icon: Database,
    title: 'Database & Cloud',
    skills: ['Firebase', 'Supabase', 'Redis', 'Elasticsearch', 'Cloud Functions'],
    color: 'from-indigo-500 to-purple-500',
  },
  {
    icon: TrendingUp,
    title: 'Business & Analytics',
    skills: ['A/B Testing', 'Google Analytics', 'SEO', 'Product Strategy', 'Metrics'],
    color: 'from-teal-500 to-cyan-500',
  },
]

export default function Skills() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section className="py-32 relative overflow-hidden" ref={ref}>
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 text-gradient">
            Skills & Expertise
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            A diverse toolkit for building exceptional digital experiences from
            concept to deployment
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {skillCategories.map((category, index) => {
            const Icon = category.icon
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1 }}
                className="group glass-effect rounded-xl p-6 hover-lift relative overflow-hidden"
                whileHover={{ scale: 1.03 }}
              >
                {/* Gradient Background on Hover */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity`}
                />

                {/* Icon */}
                <motion.div
                  className={`w-14 h-14 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center mb-4 relative z-10`}
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                >
                  <Icon className="text-white" size={28} />
                </motion.div>

                {/* Title */}
                <h3 className="text-lg font-display font-bold mb-3 relative z-10">
                  {category.title}
                </h3>

                {/* Skills List */}
                <div className="flex flex-wrap gap-2 relative z-10">
                  {category.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      className="px-2 py-1 text-xs bg-white/5 hover:bg-white/10 rounded text-gray-400 group-hover:text-gray-300 transition-colors"
                      whileHover={{ scale: 1.05, y: -2 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
        >
          {[
            { number: '50+', label: 'Technologies Mastered' },
            { number: '100+', label: 'Projects Completed' },
            { number: '5+', label: 'Years Experience' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="glass-effect rounded-xl p-6 text-center"
              whileHover={{ scale: 1.05 }}
            >
              <motion.h4
                className="text-4xl font-display font-bold text-gradient mb-2"
                initial={{ scale: 0 }}
                animate={inView ? { scale: 1 } : {}}
                transition={{ delay: 0.9 + index * 0.1, type: 'spring' }}
              >
                {stat.number}
              </motion.h4>
              <p className="text-gray-400">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Background Decorations */}
      <motion.div
        className="absolute top-1/4 left-10 w-40 h-40 rounded-full bg-primary/5 blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 20, 0],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-1/4 right-10 w-48 h-48 rounded-full bg-secondary/5 blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          x: [0, -20, 0],
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />
    </section>
  )
}

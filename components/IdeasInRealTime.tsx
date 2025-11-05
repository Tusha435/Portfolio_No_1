'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Play, Pause, Video } from 'lucide-react'

const ideaClips = [
  {
    id: 1,
    title: 'Whiteboard Session: Solving Data Pipeline Bottlenecks',
    duration: '2:15',
    thumbnail: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&q=80',
    description:
      'Watch the exact moment we discovered the solution to our 3-hour data processing issue',
    outcome: 'Feature implemented in ProjectX',
    projectLink: '#',
  },
  {
    id: 2,
    title: 'Live Coding: Building a Real-Time Notification System',
    duration: '3:45',
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&q=80',
    description:
      'From concept to working prototype in under 30 minutes using WebSockets',
    outcome: 'Shipped to 10K users',
    projectLink: '#',
  },
  {
    id: 3,
    title: 'Debugging Marathon: The Mystery of the Memory Leak',
    duration: '1:50',
    thumbnail: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=600&q=80',
    description:
      'The detective work behind finding and fixing a critical performance issue',
    outcome: '80% performance improvement',
    projectLink: '#',
  },
  {
    id: 4,
    title: 'Design Sprint: Reimagining User Onboarding',
    duration: '2:30',
    thumbnail: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=600&q=80',
    description:
      'Collaborative ideation session that led to 40% better user retention',
    outcome: 'Implemented in Dashboard 2.0',
    projectLink: '#',
  },
]

export default function IdeasInRealTime() {
  const [selectedClip, setSelectedClip] = useState<number | null>(null)
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="ideas" className="py-32 relative overflow-hidden" ref={ref}>
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 text-gradient">
            Ideas in Real-Time
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Witness the creative process behind the code. Real moments of
            breakthrough, debugging, and collaboration that shaped my projects.
          </p>
        </motion.div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {ideaClips.map((clip, index) => (
            <motion.div
              key={clip.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.1 }}
              className="group relative glass-effect rounded-xl overflow-hidden hover-lift cursor-pointer"
              onClick={() => setSelectedClip(clip.id)}
              whileHover={{ scale: 1.02 }}
            >
              {/* Thumbnail */}
              <div className="relative h-64 overflow-hidden">
                <motion.img
                  src={clip.thumbnail}
                  alt={clip.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent" />

                {/* Play Button */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  whileHover={{ scale: 1.1 }}
                >
                  <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center backdrop-blur-sm">
                    <Play className="ml-1" size={28} fill="white" />
                  </div>
                </motion.div>

                {/* Duration Badge */}
                <div className="absolute top-4 right-4 px-3 py-1 bg-dark/80 backdrop-blur-sm rounded-full text-sm font-semibold">
                  {clip.duration}
                </div>

                {/* Video Icon */}
                <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-primary/20 backdrop-blur-sm flex items-center justify-center">
                  <Video size={20} className="text-primary" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-display font-bold mb-2 group-hover:text-primary transition-colors">
                  {clip.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4">{clip.description}</p>

                {/* Outcome Badge */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">Outcome:</span>
                    <span className="text-sm text-primary font-semibold">
                      {clip.outcome}
                    </span>
                  </div>
                  <motion.a
                    href={clip.projectLink}
                    className="text-sm text-secondary hover:text-primary transition-colors"
                    onClick={(e) => e.stopPropagation()}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    View Project →
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="glass-effect rounded-xl p-8 max-w-3xl mx-auto">
            <h3 className="text-2xl font-display font-bold mb-4">
              Behind Every Feature is a Story
            </h3>
            <p className="text-gray-400 mb-6">
              These clips show the messy, creative, iterative process that leads to
              polished products. Because innovation isn't just about the final
              result—it's about the journey.
            </p>
            <motion.button
              className="px-8 py-4 bg-primary hover:bg-primary/80 rounded-lg font-semibold transition-all glow-effect"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Subscribe to My YouTube Channel
            </motion.button>
          </div>
        </motion.div>

        {/* Decorative Elements */}
        <motion.div
          className="absolute top-20 right-10 w-32 h-32 rounded-full bg-accent/10 blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{ duration: 5, repeat: Infinity }}
        />
      </div>
    </section>
  )
}

'use client'

import { motion } from 'framer-motion'
import { Brain, Code, Database, Eye, TrendingUp, Cloud, Cpu, BarChart3 } from 'lucide-react'

const skillCategories = [
  {
    icon: Brain,
    title: 'Deep Learning & Neural Networks',
    skills: [
      'PyTorch',
      'TensorFlow',
      'Keras',
      'CNN',
      'RNN/LSTM',
      'GAN',
      'Transformers',
      'BERT',
      'GPT',
    ],
    gradient: 'from-purple-500 to-pink-600',
    description: 'Building advanced neural architectures for complex AI tasks',
  },
  {
    icon: Eye,
    title: 'Computer Vision',
    skills: [
      'OpenCV',
      'YOLO',
      'ResNet',
      'Object Detection',
      'Image Segmentation',
      'Face Recognition',
      'OCR',
      'Pose Estimation',
    ],
    gradient: 'from-cyan-400 to-blue-500',
    description: 'Creating intelligent visual recognition systems',
  },
  {
    icon: BarChart3,
    title: 'Machine Learning',
    skills: [
      'Scikit-learn',
      'XGBoost',
      'LightGBM',
      'Random Forest',
      'SVM',
      'KNN',
      'Clustering',
      'Ensemble Methods',
    ],
    gradient: 'from-lime-400 to-green-500',
    description: 'Implementing classical and modern ML algorithms',
  },
  {
    icon: TrendingUp,
    title: 'NLP & Text Analytics',
    skills: [
      'Hugging Face',
      'spaCy',
      'NLTK',
      'Sentiment Analysis',
      'Named Entity Recognition',
      'Topic Modeling',
      'Text Classification',
      'Language Models',
    ],
    gradient: 'from-rose-400 to-pink-500',
    description: 'Processing and understanding natural language',
  },
  {
    icon: Database,
    title: 'Data Engineering & Processing',
    skills: [
      'Pandas',
      'NumPy',
      'Apache Spark',
      'Dask',
      'SQL',
      'MongoDB',
      'PostgreSQL',
      'ETL Pipelines',
    ],
    gradient: 'from-blue-400 to-indigo-600',
    description: 'Building robust data processing pipelines',
  },
  {
    icon: Code,
    title: 'MLOps & Deployment',
    skills: [
      'MLflow',
      'Weights & Biases',
      'Docker',
      'Kubernetes',
      'FastAPI',
      'TensorFlow Serving',
      'CI/CD',
      'Model Monitoring',
    ],
    gradient: 'from-pink-400 to-purple-600',
    description: 'Deploying and monitoring ML models at scale',
  },
  {
    icon: Cloud,
    title: 'Cloud & Big Data',
    skills: [
      'AWS SageMaker',
      'Google Cloud AI',
      'Azure ML',
      'S3',
      'BigQuery',
      'Databricks',
      'Airflow',
      'Lambda',
    ],
    gradient: 'from-orange-400 to-red-500',
    description: 'Leveraging cloud platforms for ML workflows',
  },
  {
    icon: Cpu,
    title: 'Data Visualization & BI',
    skills: [
      'Matplotlib',
      'Seaborn',
      'Plotly',
      'Tableau',
      'Power BI',
      'D3.js',
      'Streamlit',
      'Dash',
    ],
    gradient: 'from-teal-400 to-cyan-500',
    description: 'Creating impactful data visualizations and dashboards',
  },
]

interface SkillsPageProps {
  onBack: () => void
}

export default function SkillsPage({ onBack }: SkillsPageProps) {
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
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-lime-400 via-green-500 to-emerald-600">
            Tech Stack & Expertise
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Comprehensive toolkit for Data Science, Machine Learning, and AI Engineering
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 50, rotateY: -90 }}
                animate={{ opacity: 1, y: 0, rotateY: 0 }}
                transition={{
                  delay: index * 0.1,
                  type: 'spring',
                  stiffness: 100,
                }}
                whileHover={{ scale: 1.05, rotateY: 5 }}
                className="group relative glass-effect rounded-xl p-6 hover:shadow-2xl transition-all"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Gradient Background on Hover */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-10 rounded-xl transition-opacity`}
                />

                {/* Glow Effect */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${category.gradient} blur-xl opacity-0 group-hover:opacity-30 -z-10 rounded-xl`}
                  transition={{ duration: 0.3 }}
                />

                {/* Icon */}
                <motion.div
                  className={`w-16 h-16 rounded-xl bg-gradient-to-br ${category.gradient} flex items-center justify-center mb-4 relative z-10`}
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  <Icon className="text-white" size={32} />
                </motion.div>

                {/* Title */}
                <h3 className="text-lg font-display font-bold mb-2 relative z-10">
                  {category.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-400 mb-4 relative z-10">
                  {category.description}
                </p>

                {/* Skills Pills */}
                <div className="flex flex-wrap gap-2 relative z-10">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      className={`px-2 py-1 text-xs bg-white/5 hover:bg-gradient-to-r ${category.gradient} hover:text-white rounded border border-white/10 transition-all cursor-default`}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 + skillIndex * 0.05 }}
                      whileHover={{ scale: 1.1, y: -2 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>

                {/* Corner Accent */}
                <div
                  className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${category.gradient} opacity-10 rounded-xl blur-xl`}
                />
              </motion.div>
            )
          })}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-6"
        >
          {[
            { number: '100+', label: 'Technologies', gradient: 'from-purple-500 to-pink-600' },
            { number: '50+', label: 'ML Models Built', gradient: 'from-cyan-400 to-blue-500' },
            { number: '1M+', label: 'Data Points Processed', gradient: 'from-lime-400 to-green-500' },
            { number: '99%', label: 'Model Accuracy', gradient: 'from-rose-400 to-pink-500' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="glass-effect rounded-xl p-6 text-center"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                delay: 1 + index * 0.1,
                type: 'spring',
                stiffness: 200,
              }}
              whileHover={{ scale: 1.05, rotate: 5 }}
            >
              <motion.h4
                className={`text-4xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r ${stat.gradient} mb-2`}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  delay: 1.2 + index * 0.1,
                  type: 'spring',
                  stiffness: 300,
                }}
              >
                {stat.number}
              </motion.h4>
              <p className="text-gray-400">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Interactive Neural Network Visualization (Innovation #3) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-16 glass-effect rounded-xl p-8"
        >
          <h3 className="text-2xl font-display font-bold mb-6 text-center">
            Neural Network Architecture Visualization
          </h3>
          <div className="flex justify-center items-center gap-8">
            {[3, 5, 5, 3].map((nodes, layerIndex) => (
              <div key={layerIndex} className="flex flex-col gap-4">
                {[...Array(nodes)].map((_, nodeIndex) => (
                  <motion.div
                    key={nodeIndex}
                    className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{
                      delay: 1.7 + layerIndex * 0.2 + nodeIndex * 0.1,
                      type: 'spring',
                    }}
                    whileHover={{ scale: 1.3, boxShadow: '0 0 20px rgba(236, 72, 153, 0.8)' }}
                  >
                    <div className="w-8 h-8 rounded-full bg-dark/80" />
                  </motion.div>
                ))}
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Animated Background Grid */}
      <div className="absolute inset-0 -z-10 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(100, 200, 255, 0.2) 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }} />
      </div>
    </motion.div>
  )
}

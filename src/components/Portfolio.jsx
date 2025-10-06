import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Brain, Eye, Mic, Activity, Users, Sparkles, Award, TrendingUp, Zap } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { getTranslation } from '../translations/translations'

const Portfolio = ({ isDarkMode }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [filter, setFilter] = useState('all')
  const [hoveredProject, setHoveredProject] = useState(null)
  const { language } = useLanguage()
  const isRTL = language === 'fa' || language === 'ar'

  const projects = [
    {
      title: getTranslation(language, 'portfolio.projects.faceRecognition.title'),
      category: 'computer-vision',
      description: getTranslation(language, 'portfolio.projects.faceRecognition.description'),
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop',
      tags: ['PyTorch', 'Deep Learning', 'Face Recognition', 'DeepFace'],
      icon: Users,
      color: 'from-blue-500 to-cyan-500',
      metrics: { accuracy: '95%', speed: 'Real-time', dataset: '10K+ faces' },
    },
    {
      title: getTranslation(language, 'portfolio.projects.ageGender.title'),
      category: 'computer-vision',
      description: getTranslation(language, 'portfolio.projects.ageGender.description'),
      image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=800&h=600&fit=crop',
      tags: ['PyTorch', 'CNN', 'Image Processing', 'Classification'],
      icon: Brain,
      color: 'from-purple-500 to-pink-500',
      metrics: { accuracy: '92%', models: '2 Networks', precision: '90%' },
    },
    {
      title: getTranslation(language, 'portfolio.projects.yolo.title'),
      category: 'computer-vision',
      description: getTranslation(language, 'portfolio.projects.yolo.description'),
      image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=600&fit=crop',
      tags: ['YOLO', 'Ultralytics', 'Object Detection', 'Tracking'],
      icon: Eye,
      color: 'from-green-500 to-emerald-500',
      metrics: { fps: '30+ FPS', objects: 'Multi-object', tracking: 'Real-time' },
    },
    {
      title: getTranslation(language, 'portfolio.projects.emotion.title'),
      category: 'computer-vision',
      description: getTranslation(language, 'portfolio.projects.emotion.description'),
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop',
      tags: ['YOLO', 'DeepFace', 'Emotion Recognition', 'PyTorch'],
      icon: Activity,
      color: 'from-orange-500 to-red-500',
      metrics: { emotions: '7 Classes', accuracy: '88%', latency: '<100ms' },
    },
    {
      title: getTranslation(language, 'portfolio.projects.voiceAssistant.title'),
      category: 'nlp',
      description: getTranslation(language, 'portfolio.projects.voiceAssistant.description'),
      image: 'https://images.unsplash.com/photo-1589254065878-42c9da997008?w=800&h=600&fit=crop',
      tags: ['Ollama', 'Whisper', 'pyttsx3', 'Speech-to-Text'],
      icon: Mic,
      color: 'from-indigo-500 to-purple-500',
      metrics: { languages: 'Multi-lingual', offline: 'Local', wer: '5%' },
    },
    {
      title: getTranslation(language, 'portfolio.projects.medical.title'),
      category: 'computer-vision',
      description: getTranslation(language, 'portfolio.projects.medical.description'),
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop',
      tags: ['TensorFlow', 'Medical Imaging', 'CNN', 'Healthcare'],
      icon: Award,
      color: 'from-teal-500 to-cyan-500',
      metrics: { accuracy: '94%', classes: '5 Diseases', auc: '0.96' },
    },
  ]

  const categories = [
    { id: 'all', label: getTranslation(language, 'portfolio.filters.all') },
    { id: 'computer-vision', label: getTranslation(language, 'portfolio.filters.cv') },
    { id: 'nlp', label: getTranslation(language, 'portfolio.filters.nlp') },
  ]

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter)

  return (
    <section id="portfolio" className={`pt-10 pb-20 lg:pt-20 lg:pb-20 transition-colors duration-300 ${
      isDarkMode ? 'bg-gray-900/50' : 'bg-gradient-to-br from-blue-50 via-white to-indigo-50'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            {getTranslation(language, 'portfolio.title')} <span className="text-gradient">{getTranslation(language, 'portfolio.titleHighlight')}</span>
          </h2>
          <p className={`text-lg mb-8 ${
            isDarkMode ? 'text-gray-400' : 'text-blue-600'
          }`}>{getTranslation(language, 'portfolio.subtitle')}</p>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <motion.button
                key={cat.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setFilter(cat.id)}
                className={`px-6 py-2 rounded-lg font-medium transition-all ${
                  filter === cat.id
                    ? isDarkMode
                      ? 'bg-primary-600 text-white'
                      : 'bg-blue-600 text-white shadow-lg'
                    : isDarkMode
                      ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                      : 'bg-white text-gray-700 hover:bg-blue-50 border border-blue-200'
                }`}
              >
                {cat.label}
              </motion.button>
            ))}
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onHoverStart={() => setHoveredProject(index)}
              onHoverEnd={() => setHoveredProject(null)}
              className="relative group"
            >
              {/* Gradient Glow Effect */}
              <div className={`absolute -inset-1 bg-gradient-to-r ${project.color} rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`} />
              
              <motion.div
                whileHover={{ y: -8 }}
                className={`relative rounded-2xl overflow-hidden border transition-all ${
                  isDarkMode 
                    ? 'bg-gray-900 border-gray-800 group-hover:border-primary-500' 
                    : 'bg-white border-blue-100 group-hover:border-blue-300 shadow-lg group-hover:shadow-2xl'
                }`}
              >
                {/* Image Section with Overlay */}
                <div className="relative overflow-hidden h-56">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {/* Gradient Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent`} />
                  
                  {/* Floating Icon */}
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={hoveredProject === index ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -180 }}
                    transition={{ duration: 0.5, type: "spring" }}
                    className={`absolute top-4 right-4 p-3 rounded-xl bg-gradient-to-br ${project.color} shadow-lg`}
                  >
                    <project.icon className="text-white" size={24} />
                  </motion.div>

                  {/* Project Title Overlay */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-bold text-white mb-1 drop-shadow-lg">
                      {project.title}
                    </h3>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6">
                  <p className={`text-sm mb-4 line-clamp-3 ${
                    isDarkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {project.description}
                  </p>

                  {/* Metrics Section */}
                  <div className={`grid grid-cols-3 gap-2 mb-4 p-3 rounded-lg ${
                    isDarkMode ? 'bg-gray-800/50' : 'bg-gray-50'
                  }`}>
                    {Object.entries(project.metrics).map(([key, value]) => (
                      <div key={key} className="text-center">
                        <div className={`text-xs font-semibold mb-1 ${
                          isDarkMode ? 'text-primary-400' : 'text-blue-600'
                        }`}>
                          {value}
                        </div>
                        <div className={`text-xs capitalize ${
                          isDarkMode ? 'text-gray-500' : 'text-gray-500'
                        }`}>
                          {key}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <motion.span
                        key={tag}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.3, delay: index * 0.1 + tagIndex * 0.05 }}
                        className={`px-3 py-1 text-xs font-medium rounded-lg ${
                          isDarkMode 
                            ? 'bg-gray-800 text-gray-300 border border-gray-700' 
                            : 'bg-blue-50 text-blue-700 border border-blue-200'
                        }`}
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Decorative Corner Sparkle */}
                <motion.div
                  animate={hoveredProject === index ? { rotate: 360, scale: 1.2 } : { rotate: 0, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="absolute top-4 left-4 opacity-20 group-hover:opacity-40"
                >
                  <Sparkles className="text-primary-400" size={20} />
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Portfolio

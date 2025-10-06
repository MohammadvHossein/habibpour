import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Database, Brain, BarChart3, Code2, TrendingUp, Cpu, Sparkles, Download } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { getTranslation } from '../translations/translations'

const Skills = ({ isDarkMode }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const { language } = useLanguage()
  const isRTL = language === 'fa' || language === 'ar'

  const skillCategories = [
    {
      icon: Brain,
      title: getTranslation(language, 'skills.categories.deepLearning'),
      color: 'from-purple-500 to-pink-500',
      skills: [
        { name: 'PyTorch', level: 95, icon: '' },
        { name: 'TensorFlow', level: 90, icon: '' },
        { name: 'Keras', level: 88, icon: '' },
        { name: 'YOLO (Ultralytics)', level: 92, icon: '' },
      ],
    },
    {
      icon: Cpu,
      title: getTranslation(language, 'skills.categories.computerVision'),
      color: 'from-blue-500 to-cyan-500',
      skills: [
        { name: 'Image Processing', level: 95, icon: '' },
        { name: 'Object Detection', level: 92, icon: '' },
        { name: 'Face Recognition', level: 90, icon: '' },
        { name: 'OpenCV', level: 88, icon: '' },
      ],
    },
    {
      icon: Code2,
      title: getTranslation(language, 'skills.categories.programming'),
      color: 'from-green-500 to-emerald-500',
      skills: [
        { name: 'Python', level: 95, icon: '' },
        { name: 'Java', level: 75, icon: '' },
        { name: 'SQL', level: 85, icon: '' },
        { name: 'JavaScript', level: 70, icon: '' },
      ],
    },
    {
      icon: BarChart3,
      title: getTranslation(language, 'skills.categories.dataScience'),
      color: 'from-orange-500 to-red-500',
      skills: [
        { name: 'Pandas & NumPy', level: 92, icon: '' },
        { name: 'Statistical Modeling', level: 85, icon: '' },
        { name: 'Data Visualization', level: 88, icon: '' },
        { name: 'Scikit-learn', level: 90, icon: '' },
      ],
    },
    {
      icon: TrendingUp,
      title: getTranslation(language, 'skills.categories.nlp'),
      color: 'from-indigo-500 to-purple-500',
      skills: [
        { name: 'Speech-to-Text', level: 88, icon: '' },
        { name: 'Emotion Recognition', level: 85, icon: '' },
        { name: 'NLP & Transformers', level: 82, icon: '' },
        { name: 'Voice Assistants', level: 85, icon: '' },
      ],
    },
    {
      icon: Database,
      title: getTranslation(language, 'skills.categories.tools'),
      color: 'from-teal-500 to-cyan-500',
      skills: [
        { name: 'Git & GitHub', level: 88, icon: '' },
        { name: 'Docker', level: 80, icon: '' },
        { name: 'PostgreSQL', level: 85, icon: '' },
        { name: 'Jupyter', level: 92, icon: '' },
      ],
    },
  ]

  return (
    <section id="skills" className={`pt-10 pb-20 lg:pt-20 lg:pb-20 transition-colors duration-300 ${
      isDarkMode ? 'bg-gray-950' : 'bg-gradient-to-br from-blue-50 via-white to-indigo-50'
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
            {getTranslation(language, 'skills.title')} <span className="text-gradient">{getTranslation(language, 'skills.titleHighlight')}</span>
          </h2>
          <p className={`text-lg ${
            isDarkMode ? 'text-gray-400' : 'text-blue-600'
          }`}>{getTranslation(language, 'skills.subtitle')}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              whileHover={{ y: -5 }}
              className="relative group"
            >
              {/* Gradient Background Effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 rounded-2xl blur-xl transition-opacity duration-300`} />
              
              <div className={`relative p-6 rounded-2xl border transition-all ${
                isDarkMode 
                  ? 'bg-gray-900 border-gray-800 group-hover:border-primary-500' 
                  : 'bg-white border-blue-100 group-hover:border-blue-300 shadow-md group-hover:shadow-2xl'
              }`}>
                {/* Header with Icon */}
                <div className="flex items-center mb-6">
                  <motion.div 
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                    className={`p-3 rounded-xl mr-4 bg-gradient-to-br ${category.color} bg-opacity-10`}
                  >
                    <category.icon className="text-white" size={28} />
                  </motion.div>
                  <h3 className={`text-xl font-bold ${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  }`}>{category.title}</h3>
                </div>

                {/* Skills List */}
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div 
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.5, delay: categoryIndex * 0.1 + skillIndex * 0.05 }}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span className={`text-sm font-medium flex items-center gap-2 ${
                          isDarkMode ? 'text-gray-300' : 'text-gray-700'
                        }`}>
                          <span className="text-lg">{skill.icon}</span>
                          {skill.name}
                        </span>
                        <span className={`text-sm font-bold ${
                          isDarkMode ? 'text-primary-400' : 'text-blue-600'
                        }`}>{skill.level}%</span>
                      </div>
                      <div className={`h-2 rounded-full overflow-hidden ${
                        isDarkMode ? 'bg-gray-800' : 'bg-gray-200'
                      }`}>
                        <motion.div
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${skill.level}%` } : {}}
                          transition={{ 
                            duration: 1.2, 
                            delay: categoryIndex * 0.1 + skillIndex * 0.1,
                            ease: "easeOut"
                          }}
                          className={`h-full rounded-full bg-gradient-to-r ${category.color} relative overflow-hidden`}
                        >
                          {/* Shimmer Effect */}
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30"
                            animate={{
                              x: ['-100%', '200%'],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              repeatDelay: 1,
                              ease: "linear"
                            }}
                          />
                        </motion.div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Decorative Corner */}
                <div className={`absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity`}>
                  <Sparkles size={24} className="text-primary-400" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16"
        >
          <div className={`relative p-8 rounded-2xl border overflow-hidden ${
            isDarkMode 
              ? 'bg-gradient-to-r from-gray-900 to-gray-800 border-gray-700' 
              : 'bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200'
          }`}>
            {/* Animated Background Circles */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500 rounded-full blur-3xl opacity-10 animate-pulse" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500 rounded-full blur-3xl opacity-10 animate-pulse" style={{ animationDelay: '1s' }} />
            
            <div className="relative text-center">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                className="inline-block mb-4"
              >
                <Sparkles className="text-primary-400" size={32} />
              </motion.div>
              <h3 className={`text-2xl font-bold mb-3 ${
                isDarkMode ? 'text-white' : 'text-gray-900'
              }`}>
                {getTranslation(language, 'skills.learning.title')}
              </h3>
              <p className={`mb-6 max-w-2xl mx-auto ${
                isDarkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
                {getTranslation(language, 'skills.learning.description')}
              </p>
              <motion.a
                href={`${import.meta.env.BASE_URL}MohammadHosseinHabibpour.pdf`}
                download="MohammadHosseinHabibpour_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white rounded-xl font-semibold shadow-lg hover:shadow-2xl transition-all"
              >
                <Download size={20} />
                {getTranslation(language, 'skills.learning.downloadResume')}
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills

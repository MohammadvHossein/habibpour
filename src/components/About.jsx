import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Award, BookOpen, Briefcase, GraduationCap } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { getTranslation } from '../translations/translations'

const About = ({ isDarkMode }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const { language } = useLanguage()
  const isRTL = language === 'fa' || language === 'ar'

  const stats = [
    { icon: Briefcase, label: getTranslation(language, 'about.stats.experience'), value: '2+' },
    { icon: Award, label: getTranslation(language, 'about.stats.projects'), value: '10+' },
    { icon: BookOpen, label: getTranslation(language, 'about.stats.companies'), value: '2' },
    { icon: GraduationCap, label: getTranslation(language, 'about.stats.certifications'), value: '7+' },
  ]

  return (
    <section id="about" className={`pt-10 pb-10 lg:pt-20 lg:pb-20 transition-colors duration-300 ${
      isDarkMode ? 'bg-gray-900/50' : 'bg-white'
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
            {getTranslation(language, 'about.title')} <span className="text-gradient">{getTranslation(language, 'about.titleHighlight')}</span>
          </h2>
          <p className={`text-lg ${
            isDarkMode ? 'text-gray-400' : 'text-blue-600'
          }`}>{getTranslation(language, 'about.subtitle')}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-primary-700 rounded-2xl blur-2xl opacity-20" />
              <div className={`relative p-8 rounded-2xl border ${
                isDarkMode 
                  ? 'bg-gray-800 border-gray-700' 
                  : 'bg-gradient-to-br from-blue-50 to-white border-blue-200 shadow-xl'
              }`}>
                <h3 className={`text-2xl font-bold mb-4 ${
                  isDarkMode ? 'text-primary-400' : 'text-blue-600'
                }`}>{getTranslation(language, 'about.myJourney')}</h3>
                <p className={`mb-4 ${
                  isDarkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  {getTranslation(language, 'about.description1')}
                </p>
                <p className={`mb-4 ${
                  isDarkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  {getTranslation(language, 'about.description2')}
                </p>
                <p className={`${
                  isDarkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  {getTranslation(language, 'about.description3')} <span className="font-semibold text-primary-400">{getTranslation(language, 'about.hoodad')}</span> {getTranslation(language, 'about.description4')} <span className="font-semibold text-primary-400">{getTranslation(language, 'about.algorita')}</span>{getTranslation(language, 'about.description5')}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className={`relative overflow-hidden p-4 rounded-2xl border transition-all group ${
                  isDarkMode 
                    ? 'bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 hover:border-primary-500' 
                    : 'bg-gradient-to-br from-white to-blue-50 border-blue-100 hover:border-blue-400 shadow-lg hover:shadow-2xl'
                }`}
              >
                {/* Background Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Content - Flex Horizontal */}
                <div className={`relative flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  {/* Icon Circle */}
                  <div className={`flex-shrink-0 flex items-center justify-center w-16 h-16 rounded-xl ${
                    isDarkMode 
                      ? 'bg-primary-500/20 group-hover:bg-primary-500/30' 
                      : 'bg-blue-100 group-hover:bg-blue-200'
                  } transition-colors duration-300`}>
                    <stat.icon className={`${isDarkMode ? 'text-primary-400' : 'text-blue-600'} group-hover:scale-110 transition-transform`} size={28} />
                  </div>
                  
                  {/* Stats */}
                  <div className="flex-1 min-w-0">
                    <div className="text-3xl font-extrabold text-gradient leading-none tracking-tight mb-1">
                      {stat.value}
                    </div>
                    <div className={`text-xs font-medium leading-tight ${
                      isDarkMode ? 'text-gray-400 group-hover:text-gray-300' : 'text-gray-600 group-hover:text-gray-700'
                    } transition-colors`}>
                      {stat.label}
                    </div>
                  </div>
                </div>
                
                {/* Decorative Corner */}
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-primary-400/5 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className={`rounded-2xl p-8 border ${
            isDarkMode 
              ? 'bg-gradient-to-r from-primary-600/10 to-primary-800/10 border-primary-500/30' 
              : 'bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200 shadow-lg'
          }`}
        >
          <h3 className="text-2xl font-bold mb-4 text-center">{getTranslation(language, 'about.whatIDo')}</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: getTranslation(language, 'about.services.cv.title'),
                description: getTranslation(language, 'about.services.cv.description'),
              },
              {
                title: getTranslation(language, 'about.services.ml.title'),
                description: getTranslation(language, 'about.services.ml.description'),
              },
              {
                title: getTranslation(language, 'about.services.nlp.title'),
                description: getTranslation(language, 'about.services.nlp.description'),
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
                className="text-center"
              >
                <h4 className={`text-xl font-semibold mb-2 ${
                  isDarkMode ? 'text-primary-400' : 'text-blue-600'
                }`}>{item.title}</h4>
                <p className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About

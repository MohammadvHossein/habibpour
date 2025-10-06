import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Briefcase, Calendar, MapPin, ExternalLink, TrendingUp } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { getTranslation } from '../translations/translations'

const Experience = ({ isDarkMode }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const { language } = useLanguage()
  const isRTL = language === 'fa' || language === 'ar'

  const experiences = [
    {
      title: getTranslation(language, 'experience.hoodad.title'),
      company: getTranslation(language, 'experience.hoodad.company'),
      companyUrl: 'https://hoodad.com',
      location: getTranslation(language, 'experience.hoodad.location'),
      startDate: getTranslation(language, 'experience.hoodad.period').split(' - ')[0],
      endDate: getTranslation(language, 'experience.hoodad.period').split(' - ')[1],
      isCurrent: true,
      type: getTranslation(language, 'experience.hoodad.type'),
      description: getTranslation(language, 'experience.hoodad.description'),
      achievements: getTranslation(language, 'experience.hoodad.achievements'),
      technologies: ['PyTorch', 'TensorFlow', 'YOLO', 'OpenCV', 'Python', 'Docker'],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: getTranslation(language, 'experience.algorita.title'),
      company: getTranslation(language, 'experience.algorita.company'),
      companyUrl: 'https://www.linkedin.com/company/algorita',
      location: getTranslation(language, 'experience.algorita.location'),
      startDate: getTranslation(language, 'experience.algorita.period').split(' - ')[0],
      endDate: getTranslation(language, 'experience.algorita.period').split(' - ')[1],
      isCurrent: true,
      type: getTranslation(language, 'experience.algorita.type'),
      description: getTranslation(language, 'experience.algorita.description'),
      achievements: getTranslation(language, 'experience.algorita.achievements'),
      technologies: ['Machine Learning', 'Deep Learning', 'Data Science', 'AI Strategy', 'Team Leadership'],
      color: 'from-purple-500 to-pink-500',
    },
  ]

  return (
    <section id="experience" className={`pt-10 pb-20 lg:pt-20 lg:pb-20 transition-colors duration-300 ${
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
            {getTranslation(language, 'experience.title')} <span className="text-gradient">{getTranslation(language, 'experience.titleHighlight')}</span>
          </h2>
          <p className={`text-lg ${
            isDarkMode ? 'text-gray-400' : 'text-blue-600'
          }`}>{getTranslation(language, 'experience.subtitle')}</p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {/* Timeline Line */}
          <div className={`hidden md:block absolute ${isRTL ? 'right-8' : 'left-8'} top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 via-primary-600 to-primary-700`} />

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative ${isRTL ? 'pr-0 md:pr-20' : 'pl-0 md:pl-20'}`}
              >
                {/* Timeline Dot with Pulse Effect */}
                <div className={`hidden md:flex absolute ${isRTL ? 'right-8 translate-x-1/2' : 'left-8 -translate-x-1/2'} top-8 transform items-center justify-center z-10`}>
                  {exp.isCurrent ? (
                    <>
                      <motion.div
                        className="absolute w-6 h-6 rounded-full bg-primary-500 opacity-20"
                        animate={{
                          scale: [1, 1.5, 1],
                          opacity: [0.2, 0.5, 0.2],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                        }}
                      />
                      <div className="w-4 h-4 rounded-full bg-primary-500 border-4 border-gray-900 shadow-lg shadow-primary-500/50" />
                    </>
                  ) : (
                    <div className="w-3 h-3 rounded-full bg-gray-600 border-4 border-gray-900" />
                  )}
                </div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className={`p-6 rounded-2xl border transition-all ${
                    isDarkMode 
                      ? 'bg-gray-800 border-gray-700 hover:border-primary-500' 
                      : 'bg-white border-blue-100 hover:border-blue-300 shadow-lg hover:shadow-xl'
                  }`}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Briefcase className={`${isDarkMode ? 'text-primary-400' : 'text-blue-600'}`} size={20} />
                        <h3 className="text-xl font-bold">{exp.title}</h3>
                        {exp.isCurrent && (
                          <span className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg">
                            <TrendingUp size={12} />
                            {getTranslation(language, 'experience.current')}
                          </span>
                        )}
                      </div>
                      <a
                        href={exp.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-lg font-semibold text-gradient hover:opacity-80 transition-opacity inline-flex items-center gap-2 group"
                      >
                        {exp.company}
                        <ExternalLink size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </a>
                      <div className={`flex flex-wrap items-center gap-4 mt-2 text-sm ${
                        isDarkMode ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        <span className="flex items-center gap-1 font-medium">
                          <Calendar size={14} />
                          {exp.startDate} - {exp.endDate}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin size={14} />
                          {exp.location}
                        </span>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          isDarkMode 
                            ? 'bg-primary-600/20 text-primary-400 border border-primary-500/30' 
                            : 'bg-blue-100 text-blue-700 border border-blue-200'
                        }`}>
                          {exp.type}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className={`mb-4 ${
                    isDarkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    {exp.description}
                  </p>

                  {/* Achievements */}
                  <div className="mb-4">
                    <h4 className={`text-sm font-semibold mb-2 ${
                      isDarkMode ? 'text-gray-300' : 'text-gray-700'
                    }`}>{getTranslation(language, 'experience.keyAchievements')}</h4>
                    <ul className={`space-y-2 ${
                      isDarkMode ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <span className="text-primary-400 mt-1">▹</span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div>
                    <h4 className={`text-sm font-semibold mb-2 ${
                      isDarkMode ? 'text-gray-300' : 'text-gray-700'
                    }`}>{getTranslation(language, 'experience.technologies')}</h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className={`px-3 py-1 rounded-lg text-xs font-medium ${
                            isDarkMode 
                              ? 'bg-gray-700 text-gray-300' 
                              : 'bg-blue-50 text-blue-700'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Decorative Gradient */}
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${exp.color} opacity-5 rounded-2xl blur-2xl -z-10`} />
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience

import { motion } from 'framer-motion'
import { ArrowUp, Github, Linkedin, Instagram, Mail, MapPin, Sparkles, Code2, Brain, Zap } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { getTranslation } from '../translations/translations'

const Footer = () => {
  const { language } = useLanguage()
  const isRTL = language === 'fa' || language === 'ar'
  
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const currentYear = new Date().getFullYear()

  const expertise = [
    { icon: Brain, text: getTranslation(language, 'footer.expertise.deepLearning') },
    { icon: Code2, text: getTranslation(language, 'footer.expertise.computerVision') },
    { icon: Zap, text: getTranslation(language, 'footer.expertise.nlp') },
  ]

  const socialLinks = [
    { icon: Github, href: 'https://github.com/MohammadvHossein', label: 'GitHub', color: 'hover:text-gray-300' },
    { icon: Linkedin, href: 'https://linkedin.com/in/mohammad-hossein-habibpour-4a23a6208', label: 'LinkedIn', color: 'hover:text-blue-400' },
    { icon: Instagram, href: 'https://instagram.com/mohammadvxl', label: 'Instagram', color: 'hover:text-pink-400' },
    { icon: Mail, href: 'mailto:habibpour.programming@gmail.com', label: 'Email', color: 'hover:text-primary-400' },
  ]

  return (
    <footer className="relative bg-gradient-to-b from-gray-950 to-black border-t border-gray-800 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 bg-primary-500/5 rounded-full blur-3xl -bottom-48 -left-48 animate-pulse" />
        <div className="absolute w-96 h-96 bg-blue-500/5 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
          {/* Brand Section */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="text-primary-400" size={28} />
                <h3 className="text-3xl font-bold text-gradient">Mohammad Hossein Habibpour</h3>
              </div>
              <p className="text-gray-400 mb-6 max-w-md leading-relaxed">
                {getTranslation(language, 'footer.description')}
              </p>
              
              {/* Expertise Tags */}
              <div className="flex flex-wrap gap-3 mb-6">
                {expertise.map((item, index) => (
                  <motion.div
                    key={item.text}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg"
                  >
                    <item.icon size={16} className="text-primary-400" />
                    <span className="text-sm text-gray-300">{item.text}</span>
                  </motion.div>
                ))}
              </div>

              {/* Location */}
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <MapPin size={16} className="text-primary-400" />
                <span>{language === 'fa' ? 'تهران، ایران' : language === 'ar' ? 'طهران، إيران' : 'Tehran, Iran'}</span>
              </div>
            </motion.div>
          </div>

          {/* Quick Navigation & Specializations */}
          <div className="grid grid-cols-2 gap-8">
            {/* Quick Navigation */}
            <div>
              <h4 className="text-lg font-bold mb-4 text-white">{getTranslation(language, 'footer.links')}</h4>
              <ul className="space-y-3">
                {[
                  { id: 'home', label: getTranslation(language, 'nav.home') },
                  { id: 'about', label: getTranslation(language, 'nav.about') },
                  { id: 'experience', label: getTranslation(language, 'nav.experience') },
                  { id: 'skills', label: getTranslation(language, 'nav.skills') },
                  { id: 'portfolio', label: getTranslation(language, 'nav.portfolio') },
                  { id: 'contact', label: getTranslation(language, 'nav.contact') },
                ].map((item, index) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    viewport={{ once: true }}
                  >
                    <a
                      href={`#${item.id}`}
                      className="text-gray-400 hover:text-primary-400 transition-colors text-sm flex items-center gap-2 group"
                    >
                      <span className="w-0 h-0.5 bg-primary-400 group-hover:w-4 transition-all duration-300" />
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Specializations */}
            <div>
              <h4 className="text-lg font-bold mb-4 text-white">{getTranslation(language, 'footer.specializations')}</h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                {getTranslation(language, 'footer.specializationsList').map((item, index) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-primary-400 rounded-full" />
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 mb-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                className={`p-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-all ${social.color}`}
                aria-label={social.label}
              >
                <social.icon size={20} />
              </motion.a>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-center md:text-left">
            <p className="text-gray-400 text-sm">
              {getTranslation(language, 'footer.copyright').replace('{year}', currentYear)}
            </p>
          </div>

          {/* Scroll to Top Button */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
            className="p-3 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 rounded-xl transition-all shadow-lg hover:shadow-primary-500/50"
            aria-label="Scroll to top"
          >
            <ArrowUp size={20} />
          </motion.button>
        </div>
      </div>
    </footer>
  )
}

export default Footer

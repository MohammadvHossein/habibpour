import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Mail, MapPin, Phone, Send, Github, Linkedin, Instagram } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { getTranslation } from '../translations/translations'

const Contact = ({ isDarkMode }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const { language } = useLanguage()
  const isRTL = language === 'fa' || language === 'ar'
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    alert('Thank you for your message! I will get back to you soon.')
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const contactInfo = [
    {
      icon: Mail,
      title: getTranslation(language, 'contact.email'),
      value: 'habibpour.programming@gmail.com',
      link: 'mailto:habibpour.programming@gmail.com',
    },
    {
      icon: Phone,
      title: getTranslation(language, 'contact.phone'),
      value: '+98 912 924 1998',
      link: 'tel:+989129241998',
    },
    {
      icon: MapPin,
      title: getTranslation(language, 'contact.location'),
      value: 'Tehran, Iran',
      link: 'https://www.google.com/maps/place/Tehran',
    },
  ]

  const socialLinks = [
    { icon: Github, href: 'https://github.com/MohammadvHossein', label: 'GitHub', color: 'hover:text-gray-400' },
    { icon: Linkedin, href: 'https://linkedin.com/in/mohammad-hossein-habibpour-4a23a6208', label: 'LinkedIn', color: 'hover:text-blue-400' },
    { icon: Instagram, href: 'https://instagram.com/mohammadvxl', label: 'Instagram', color: 'hover:text-pink-400' },
  ]

  return (
    <section id="contact" className={`pt-10 pb-20 lg:pt-20 lg:pb-20 transition-colors duration-300 ${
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
            {getTranslation(language, 'contact.title')} <span className="text-gradient">{getTranslation(language, 'contact.titleHighlight')}</span>
          </h2>
          <p className={`text-lg ${
            isDarkMode ? 'text-gray-400' : 'text-blue-600'
          }`}>{getTranslation(language, 'contact.subtitle')}</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold mb-6">{getTranslation(language, 'contact.info')}</h3>
            <p className={`mb-8 ${
              isDarkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              {getTranslation(language, 'contact.description')}
            </p>

            <div className="space-y-6 mb-8">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={info.title}
                  href={info.link}
                  target={info.title === 'Location' ? '_blank' : '_self'}
                  rel={info.title === 'Location' ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  whileHover={{ x: 10 }}
                  className={`flex items-center gap-4 p-4 rounded-lg border transition-all group ${
                    isDarkMode 
                      ? 'bg-gray-900 border-gray-800 hover:border-primary-500' 
                      : 'bg-white border-blue-100 hover:border-blue-300 shadow-md hover:shadow-lg'
                  }`}
                >
                  <div className={`p-3 rounded-lg transition-colors ${
                    isDarkMode 
                      ? 'bg-primary-600/20 group-hover:bg-primary-600/30' 
                      : 'bg-blue-100 group-hover:bg-blue-200'
                  }`}>
                    <info.icon className={isDarkMode ? 'text-primary-400' : 'text-blue-600'} size={24} />
                  </div>
                  <div>
                    <div className={`text-sm ${
                      isDarkMode ? 'text-gray-500' : 'text-gray-500'
                    }`}>{info.title}</div>
                    <div className={`font-medium ${
                      isDarkMode ? 'text-gray-300' : 'text-gray-900'
                    }`} dir="ltr">{info.value}</div>
                  </div>
                </motion.a>
              ))}
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">{getTranslation(language, 'contact.followMe')}</h4>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                    className={`p-3 rounded-lg border transition-all ${social.color} ${
                      isDarkMode 
                        ? 'bg-gray-900 border-gray-800 hover:border-primary-500' 
                        : 'bg-white border-blue-100 hover:border-blue-300 shadow-md'
                    }`}
                    aria-label={social.label}
                  >
                    <social.icon size={24} />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className={`block text-sm font-medium mb-2 ${
                  isDarkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  {getTranslation(language, 'contact.form.name')}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-3 rounded-lg focus:outline-none transition-colors border ${
                    isDarkMode 
                      ? 'bg-gray-900 border-gray-800 focus:border-primary-500 text-gray-100' 
                      : 'bg-white border-blue-200 focus:border-blue-500 text-gray-900'
                  }`}
                  placeholder={getTranslation(language, 'contact.form.namePlaceholder')}
                />
              </div>

              <div>
                <label htmlFor="email" className={`block text-sm font-medium mb-2 ${
                  isDarkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  {getTranslation(language, 'contact.form.email')}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-3 rounded-lg focus:outline-none transition-colors border ${
                    isDarkMode 
                      ? 'bg-gray-900 border-gray-800 focus:border-primary-500 text-gray-100' 
                      : 'bg-white border-blue-200 focus:border-blue-500 text-gray-900'
                  }`}
                  placeholder={getTranslation(language, 'contact.form.emailPlaceholder')}
                />
              </div>

              <div>
                <label htmlFor="subject" className={`block text-sm font-medium mb-2 ${
                  isDarkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  {getTranslation(language, 'contact.form.subject')}
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-3 rounded-lg focus:outline-none transition-colors border ${
                    isDarkMode 
                      ? 'bg-gray-900 border-gray-800 focus:border-primary-500 text-gray-100' 
                      : 'bg-white border-blue-200 focus:border-blue-500 text-gray-900'
                  }`}
                  placeholder={getTranslation(language, 'contact.form.subjectPlaceholder')}
                />
              </div>

              <div>
                <label htmlFor="message" className={`block text-sm font-medium mb-2 ${
                  isDarkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  {getTranslation(language, 'contact.form.message')}
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  className={`w-full px-4 py-3 rounded-lg focus:outline-none transition-colors border resize-none ${
                    isDarkMode 
                      ? 'bg-gray-900 border-gray-800 focus:border-primary-500 text-gray-100' 
                      : 'bg-white border-blue-200 focus:border-blue-500 text-gray-900'
                  }`}
                  placeholder={getTranslation(language, 'contact.form.messagePlaceholder')}
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full px-8 py-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 ${
                  isDarkMode 
                    ? 'bg-primary-600 hover:bg-primary-700 text-white' 
                    : 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl'
                }`}
              >
                <span>{getTranslation(language, 'contact.form.send')}</span>
                <Send size={18} />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact

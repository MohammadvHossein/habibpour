import { motion } from 'framer-motion'
import { ChevronDown, Github, Linkedin, Mail, Instagram } from 'lucide-react'
import ParticleBackground from './ParticleBackground'
import { useLanguage } from '../contexts/LanguageContext'
import { getTranslation } from '../translations/translations'
import profileImage from '/profile.jpg'

const Hero = ({ isDarkMode }) => {
  const { language } = useLanguage()
  const isRTL = language === 'fa' || language === 'ar'
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center overflow-hidden w-full pt-20"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-primary-500/20 rounded-full blur-3xl -top-48 -left-48 animate-float" />
        <div className="absolute w-96 h-96 bg-primary-600/20 rounded-full blur-3xl -bottom-48 -right-48 animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute w-80 h-80 bg-blue-400/10 rounded-full blur-3xl top-1/2 left-1/4 animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute w-72 h-72 bg-primary-700/15 rounded-full blur-3xl top-1/3 right-1/4 animate-float" style={{ animationDelay: '1.5s' }} />
      </div>
      
      {/* Animated Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f12_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f12_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      
      {/* Particle Background */}
      <ParticleBackground />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        {/* Main Content Grid */}
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content - Desktop */}
          <div className={`text-center ${isRTL ? 'lg:text-right' : 'lg:text-left'} order-1 lg:order-1`}>
            {/* Welcome Badge - Desktop Only */}
            <motion.div variants={itemVariants} className="mb-6 hidden lg:block">
              <span className="inline-block px-4 py-2 bg-primary-500/10 border border-primary-500/30 rounded-full text-primary-400 text-sm font-medium">
                {getTranslation(language, 'hero.welcome')}
              </span>
            </motion.div>

            {/* Title - Mobile & Desktop */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6"
            >
              {getTranslation(language, 'hero.greeting')}{' '}
              <span className="text-gradient glow-text">{getTranslation(language, 'hero.name')}</span>
            </motion.h1>

            {/* Description - Desktop Only */}
            <motion.p
              variants={itemVariants}
              className={`text-xl md:text-2xl mb-4 hidden lg:block ${
                isDarkMode ? 'text-gray-400' : 'text-gray-600'
              }`}
            >
              {getTranslation(language, 'hero.title')}
            </motion.p>

            <motion.p
              variants={itemVariants}
              className={`text-lg mb-8 hidden lg:block ${
                isDarkMode ? 'text-gray-500' : 'text-gray-600'
              }`}
            >
              {getTranslation(language, 'hero.description')}
            </motion.p>

            {/* Buttons - Desktop Only */}
            <motion.div variants={itemVariants} className={`hidden lg:flex flex-wrap ${isRTL ? 'justify-end flex-row-reverse' : 'justify-start'} gap-4 mb-8`}>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-primary-600 hover:bg-primary-700 rounded-lg font-medium transition-colors"
              >
                {getTranslation(language, 'hero.getInTouch')}
              </motion.a>
              <motion.a
                href="#portfolio"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-8 py-3 rounded-lg font-medium transition-colors ${
                  isDarkMode 
                    ? 'bg-gray-800 hover:bg-gray-700 text-white' 
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-900'
                }`}
              >
                {getTranslation(language, 'hero.viewProjects')}
              </motion.a>
            </motion.div>

            {/* Social Icons - Desktop Only */}
            <motion.div variants={itemVariants} className={`hidden lg:flex ${isRTL ? 'justify-end flex-row-reverse' : 'justify-start'} gap-4 sm:gap-6`}>
              {[
                { Icon: Github, href: 'https://github.com/MohammadvHossein', label: 'GitHub' },
                { Icon: Linkedin, href: 'https://linkedin.com/in/mohammad-hossein-habibpour-4a23a6208', label: 'LinkedIn' },
                { Icon: Instagram, href: 'https://instagram.com/mohammadvxl', label: 'Instagram' },
                { Icon: Mail, href: 'mailto:habibpour.programming@gmail.com', label: 'Email' },
              ].map(({ Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className={`p-3 rounded-lg transition-colors ${
                    isDarkMode 
                      ? 'bg-gray-800 hover:bg-primary-600 text-gray-100' 
                      : 'bg-gray-200 hover:bg-primary-100 text-gray-900'
                  }`}
                  aria-label={label}
                >
                  <Icon size={24} />
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Profile Image - Order 2 on mobile */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center lg:justify-end order-2"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
              {/* Animated Neural Network Nodes - More nodes */}
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={`node-${i}`}
                  className="absolute w-3 h-3 rounded-full"
                  style={{
                    top: `${Math.sin(i * Math.PI / 6) * 48 + 50}%`,
                    left: `${Math.cos(i * Math.PI / 6) * 48 + 50}%`,
                    background: `hsl(${240 + i * 15}, 70%, 60%)`,
                    boxShadow: `0 0 15px hsl(${240 + i * 15}, 70%, 60%)`,
                  }}
                  animate={{
                    scale: [1, 2, 1],
                    opacity: [0.4, 1, 0.4],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: i * 0.12,
                  }}
                />
              ))}

              {/* Orbiting Data Points - More orbits */}
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={`orbit-${i}`}
                  className="absolute inset-0"
                  animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
                  transition={{
                    duration: 8 + i * 2,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  <div 
                    className="absolute w-2.5 h-2.5 rounded-full"
                    style={{
                      top: `${15 + i * 12}%`,
                      left: '50%',
                      background: i % 2 === 0 ? '#60a5fa' : '#a78bfa',
                      boxShadow: `0 0 20px ${i % 2 === 0 ? '#60a5fa' : '#a78bfa'}`,
                    }}
                  />
                </motion.div>
              ))}

              {/* Particle Burst Effect */}
              {[...Array(16)].map((_, i) => (
                <motion.div
                  key={`particle-${i}`}
                  className="absolute w-1.5 h-1.5 rounded-full bg-primary-400"
                  style={{
                    top: '50%',
                    left: '50%',
                  }}
                  animate={{
                    x: [0, Math.cos(i * Math.PI / 8) * 120],
                    y: [0, Math.sin(i * Math.PI / 8) * 120],
                    opacity: [0.8, 0],
                    scale: [1, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.1,
                    repeatDelay: 1,
                  }}
                />
              ))}

              {/* Floating AI Icons/Symbols - More energetic */}
              <motion.div
                className="absolute -top-4 -right-4"
                animate={{
                  y: [0, -15, 0],
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              >
                <div className="bg-gradient-to-br from-primary-600/40 to-purple-600/40 backdrop-blur-md p-3 rounded-xl border border-primary-400/60 shadow-2xl animate-pulse">
                  <svg className="w-6 h-6 text-primary-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
              </motion.div>

              <motion.div
                className="absolute -bottom-4 -left-4"
                animate={{
                  y: [0, 15, 0],
                  rotate: [0, -10, 10, 0],
                  scale: [1, 1.15, 1],
                }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  delay: 0.3,
                }}
              >
                <div className="bg-gradient-to-br from-blue-600/40 to-cyan-600/40 backdrop-blur-md p-3 rounded-xl border border-blue-400/60 shadow-2xl animate-pulse">
                  <svg className="w-6 h-6 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                  </svg>
                </div>
              </motion.div>

              <motion.div
                className="absolute top-1/4 -left-6"
                animate={{
                  x: [-8, 8, -8],
                  rotate: [0, 15, -15, 0],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  delay: 0.6,
                }}
              >
                <div className="bg-gradient-to-br from-emerald-600/40 to-teal-600/40 backdrop-blur-md p-2.5 rounded-xl border border-emerald-400/60 shadow-2xl animate-pulse">
                  <svg className="w-5 h-5 text-emerald-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                  </svg>
                </div>
              </motion.div>

              <motion.div
                className="absolute top-1/3 -right-6"
                animate={{
                  x: [8, -8, 8],
                  rotate: [0, -15, 15, 0],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 2.3,
                  repeat: Infinity,
                  delay: 0.9,
                }}
              >
                <div className="bg-gradient-to-br from-violet-600/40 to-fuchsia-600/40 backdrop-blur-md p-2.5 rounded-xl border border-violet-400/60 shadow-2xl animate-pulse">
                  <svg className="w-5 h-5 text-violet-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
              </motion.div>

              {/* Extra Floating Icons for more energy */}
              <motion.div
                className="absolute bottom-1/4 -right-8"
                animate={{
                  y: [0, -12, 0],
                  x: [0, 5, 0],
                  rotate: [0, 20, 0],
                  scale: [1, 1.15, 1],
                }}
                transition={{
                  duration: 2.7,
                  repeat: Infinity,
                  delay: 1.2,
                }}
              >
                <div className="bg-gradient-to-br from-orange-600/40 to-red-600/40 backdrop-blur-md p-2.5 rounded-xl border border-orange-400/60 shadow-2xl animate-pulse">
                  <svg className="w-5 h-5 text-orange-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                  </svg>
                </div>
              </motion.div>

              <motion.div
                className="absolute bottom-1/3 -left-8"
                animate={{
                  y: [0, 12, 0],
                  x: [0, -5, 0],
                  rotate: [0, -20, 0],
                  scale: [1, 1.15, 1],
                }}
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  delay: 1.5,
                }}
              >
                <div className="bg-gradient-to-br from-pink-600/40 to-rose-600/40 backdrop-blur-md p-2.5 rounded-xl border border-pink-400/60 shadow-2xl animate-pulse">
                  <svg className="w-5 h-5 text-pink-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                </div>
              </motion.div>

              {/* Multiple Pulsing Glow Effects */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-primary-500 to-primary-700 rounded-full blur-3xl opacity-30"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.6, 0.3],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
              />
              <motion.div
                className="absolute inset-0 bg-gradient-to-l from-blue-500 to-purple-700 rounded-full blur-3xl opacity-20"
                animate={{
                  scale: [1.2, 1, 1.2],
                  opacity: [0.2, 0.5, 0.2],
                  rotate: [360, 180, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                }}
              />
              <motion.div
                className="absolute inset-0 bg-gradient-to-tr from-cyan-500 to-pink-500 rounded-full blur-2xl opacity-25"
                animate={{
                  scale: [1, 1.15, 1],
                  opacity: [0.25, 0.5, 0.25],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                }}
              />

              {/* Main Profile Image */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="relative w-full h-full"
              >
                <img
                  src={profileImage}
                  alt="Mohammad Hossein Habibpour"
                  className="relative w-full h-full rounded-full object-cover border-4 border-primary-500/30 shadow-2xl"
                />
              </motion.div>

              {/* Multiple Scanning Line Effects */}
              <motion.div
                className="absolute inset-0 overflow-hidden rounded-full pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.7, 0] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 1,
                }}
              >
                <motion.div
                  className="absolute w-full h-1 bg-gradient-to-r from-transparent via-primary-400 to-transparent shadow-lg"
                  style={{ boxShadow: '0 0 20px rgba(99, 102, 241, 0.8)' }}
                  animate={{ top: ['0%', '100%'] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    repeatDelay: 2,
                  }}
                />
              </motion.div>

              {/* Horizontal Scan */}
              <motion.div
                className="absolute inset-0 overflow-hidden rounded-full pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.6, 0] }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  repeatDelay: 1.5,
                  delay: 1,
                }}
              >
                <motion.div
                  className="absolute h-full w-1 bg-gradient-to-b from-transparent via-cyan-400 to-transparent shadow-lg"
                  style={{ boxShadow: '0 0 20px rgba(34, 211, 238, 0.8)' }}
                  animate={{ left: ['0%', '100%'] }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    repeatDelay: 2.5,
                    delay: 1,
                  }}
                />
              </motion.div>

              {/* Energy Rings */}
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={`ring-${i}`}
                  className="absolute inset-0 rounded-full border-2 border-primary-400/30 pointer-events-none"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{
                    scale: [0.8, 1.3],
                    opacity: [0.6, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.7,
                  }}
                />
              ))}
            </div>
          </motion.div>

          {/* Description - Mobile Only (Order 3) */}
          <div className="text-center order-3 lg:hidden w-full">
            <motion.p
              variants={itemVariants}
              className={`text-xl md:text-2xl mb-2 ${
                isDarkMode ? 'text-gray-400' : 'text-gray-600'
              }`}
            >
              {getTranslation(language, 'hero.title')}
            </motion.p>

            <motion.p
              variants={itemVariants}
              className={`text-base mb-4 ${
                isDarkMode ? 'text-gray-500' : 'text-gray-600'
              }`}
            >
              {getTranslation(language, 'hero.description')}
            </motion.p>
          </div>

          {/* Buttons - Mobile Only (Order 4) */}
          <div className="text-center order-4 lg:hidden w-full">
            <motion.div variants={itemVariants} className={`flex flex-wrap justify-center ${isRTL ? 'flex-row-reverse' : ''} gap-4 mb-4`}>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-primary-600 hover:bg-primary-700 rounded-lg font-medium transition-colors"
              >
                {getTranslation(language, 'hero.getInTouch')}
              </motion.a>
              <motion.a
                href="#portfolio"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-8 py-3 rounded-lg font-medium transition-colors ${
                  isDarkMode 
                    ? 'bg-gray-800 hover:bg-gray-700 text-white' 
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-900'
                }`}
              >
                {getTranslation(language, 'hero.viewProjects')}
              </motion.a>
            </motion.div>

            <motion.div variants={itemVariants} className={`flex justify-center ${isRTL ? 'flex-row-reverse' : ''} gap-4 sm:gap-6 mb-4`}>
              {[
                { Icon: Github, href: 'https://github.com/MohammadvHossein', label: 'GitHub' },
                { Icon: Linkedin, href: 'https://linkedin.com/in/mohammad-hossein-habibpour-4a23a6208', label: 'LinkedIn' },
                { Icon: Instagram, href: 'https://instagram.com/mohammadvxl12', label: 'Instagram' },
                { Icon: Mail, href: 'mailto:habibpour.programming@gmail.com', label: 'Email' },
              ].map(({ Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className={`p-3 rounded-lg transition-colors ${
                    isDarkMode 
                      ? 'bg-gray-800 hover:bg-primary-600 text-gray-100' 
                      : 'bg-gray-200 hover:bg-primary-100 text-gray-900'
                  }`}
                  aria-label={label}
                >
                  <Icon size={24} />
                </motion.a>
              ))}
            </motion.div>

            {/* Scroll Down Indicator - Mobile */}
            <motion.div
              variants={itemVariants}
              className="flex justify-center mt-2"
            >
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ChevronDown size={32} className="text-primary-400" />
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Down Indicator - Desktop */}
        <motion.div
          variants={itemVariants}
          className="hidden lg:flex justify-center mt-16"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown size={32} className="text-primary-400" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero

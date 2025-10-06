import { createContext, useContext, useState, useEffect } from 'react'

const LanguageContext = createContext()

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('language') || 'en'
  })

  useEffect(() => {
    localStorage.setItem('language', language)
    
    // Set document direction and lang
    const isRTL = language === 'fa' || language === 'ar'
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr'
    document.documentElement.lang = language
    
    // Add language-specific font class
    document.documentElement.classList.remove('font-vazir', 'font-arabic', 'font-inter')
    if (language === 'fa') {
      document.documentElement.classList.add('font-vazir')
    } else if (language === 'ar') {
      document.documentElement.classList.add('font-arabic')
    } else {
      document.documentElement.classList.add('font-inter')
    }
  }, [language])

  const changeLanguage = (lang) => {
    setLanguage(lang)
  }

  return (
    <LanguageContext.Provider value={{ language, changeLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}

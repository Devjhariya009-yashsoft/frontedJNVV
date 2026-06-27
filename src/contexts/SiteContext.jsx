import { createContext, useContext, useState, useCallback } from 'react'

const SiteContext = createContext()

export function SiteProvider({ children }) {
  const [language, setLanguage] = useState('en')
  const [isLoading, setIsLoading] = useState(false)

  const toggleLanguage = useCallback(() => {
    setLanguage((prev) => (prev === 'en' ? 'hi' : 'en'))
  }, [])

  return (
    <SiteContext.Provider value={{ language, toggleLanguage, isLoading, setIsLoading }}>
      {children}
    </SiteContext.Provider>
  )
}

export function useSite() {
  const context = useContext(SiteContext)
  if (!context) {
    throw new Error('useSite must be used within a SiteProvider')
  }
  return context
}

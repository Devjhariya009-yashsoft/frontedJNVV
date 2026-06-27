import { useSite } from '../../contexts/SiteContext'
import { Languages } from 'lucide-react'

export default function LanguageSwitcher() {
  const { language, toggleLanguage } = useSite()

  return (
    <button
      onClick={toggleLanguage}
      aria-label={`Switch language to ${language === 'en' ? 'Hindi' : 'English'}`}
      className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
    >
      <Languages className="h-4 w-4" />
      <span className="uppercase">{language === 'en' ? 'HI' : 'EN'}</span>
    </button>
  )
}

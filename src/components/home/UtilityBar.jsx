import { useState, useEffect } from 'react'
import { Volume2 } from 'lucide-react'

export default function UtilityBar() {
  const [reading, setReading] = useState(false)
  const [langDropdownOpen, setLangDropdownOpen] = useState(false)
  const [currentLang, setCurrentLang] = useState('English')

  useEffect(() => {
    // Inject Google Translate script for whole-website translation
    if (!document.getElementById('google-translate-script')) {
      window.googleTranslateElementInit = () => {
        if (window.google && window.google.translate) {
          new window.google.translate.TranslateElement({ 
            pageLanguage: 'en', 
            includedLanguages: 'en,hi', 
            autoDisplay: false 
          }, 'google_translate_element');
        }
      };
      const script = document.createElement('script');
      script.id = 'google-translate-script';
      script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  const handleLanguageChange = (langCode, langName) => {
    setCurrentLang(langName);
    setLangDropdownOpen(false);
    
    // Find the hidden Google Translate select dropdown and trigger change
    const triggerTranslation = () => {
      const select = document.querySelector('.goog-te-combo');
      if (select) {
        select.value = langCode;
        select.dispatchEvent(new Event('change'));
      }
    };

    triggerTranslation();
    // Fallback if script is still loading
    setTimeout(triggerTranslation, 1000);
  };

  const changeFontSize = (size) => {
    document.documentElement.style.fontSize = size;
  }

  const toggleScreenReader = () => {
    setReading(!reading)
    if (!reading) {
      const utterance = new SpeechSynthesisUtterance("Screen reader access enabled.");
      window.speechSynthesis.speak(utterance);
    } else {
      window.speechSynthesis.cancel();
    }
  }

  return (
    <div className="bg-white border-b border-[#E6E6E6] text-[12px] text-[#1A1A1A] z-[100] relative">
      <div className="max-w-[1440px] mx-auto px-6 h-10 flex items-center justify-between">
        {/* Left */}
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-2">
            <img src="https://upload.wikimedia.org/wikipedia/en/4/41/Flag_of_India.svg" alt="India Flag" className="h-[14px]" />
            <span className="font-body font-semibold text-[11px] uppercase tracking-wide text-[#1A1A1A]">
              GOVERNMENT OF INDIA
            </span>
          </div>
          <div className="flex items-center gap-2">
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg" alt="Emblem" className="h-4 grayscale" />
            <span className="font-body font-semibold text-[11px] uppercase tracking-wide text-[#1A1A1A]">
              Rashtriya Krishi Vikas Yojana (RKVY)
            </span>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-3 text-[11px]">
          <a href="#main-content" className="text-[#1A1A1A] no-underline hover:text-[#106B38] transition-colors font-body">Skip to Main Content</a>
          <span className="text-[#E6E6E6]">|</span>
          <button 
            onClick={toggleScreenReader}
            className="flex items-center gap-1.5 bg-transparent border-none cursor-pointer text-[11px] text-[#1A1A1A] font-body hover:text-[#106B38] transition-colors p-0"
          >
            <Volume2 className="w-3.5 h-3.5" />
            Screen Reader Access
          </button>
          <span className="text-[#E6E6E6]">|</span>
          <div className="flex gap-2">
            <button onClick={() => changeFontSize('14px')} className="bg-transparent border-none cursor-pointer text-[12px] font-medium text-[#1A1A1A] font-body hover:text-[#106B38] transition-colors p-0" aria-label="Decrease font size">A-</button>
            <button onClick={() => changeFontSize('16px')} className="bg-transparent border-none cursor-pointer text-[13px] font-medium text-[#1A1A1A] font-body hover:text-[#106B38] transition-colors p-0" aria-label="Default font size">A</button>
            <button onClick={() => changeFontSize('18px')} className="bg-transparent border-none cursor-pointer text-[14px] font-semibold text-[#1A1A1A] font-body hover:text-[#106B38] transition-colors p-0" aria-label="Increase font size">A+</button>
          </div>
          <span className="text-[#E6E6E6]">|</span>
          
          <div className="relative">
            <button 
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="flex items-center gap-1 bg-transparent border-none cursor-pointer text-[11px] text-[#1A1A1A] font-body hover:text-[#106B38] transition-colors p-0"
            >
              <span>{currentLang}</span><span className="text-[8px]">▼</span>
            </button>
            
            {langDropdownOpen && (
              <div className="absolute right-0 top-full mt-1 w-24 bg-white border border-[#E6E6E6] shadow-md rounded-md overflow-hidden z-50">
                <button 
                  onClick={() => handleLanguageChange('en', 'English')}
                  className="w-full text-left px-3 py-2 text-[11px] text-[#1A1A1A] hover:bg-[#F0F8F4] hover:text-[#106B38] transition-colors"
                >
                  English
                </button>
                <button 
                  onClick={() => handleLanguageChange('hi', 'हिंदी')}
                  className="w-full text-left px-3 py-2 text-[11px] text-[#1A1A1A] hover:bg-[#F0F8F4] hover:text-[#106B38] transition-colors"
                >
                  हिंदी
                </button>
              </div>
            )}
            {/* Hidden div for Google Translate injection */}
            <div id="google_translate_element" style={{ display: 'none' }}></div>
          </div>
        </div>
      </div>
    </div>
  )
}

import { useLanguage } from '../../context/LanguageContext'
import type { Language } from '../../types'
import { ChevronDown, Globe } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'

const languageLabels: Record<Language, string> = {
  es: 'ES',
  en: 'EN',
  pt: 'PT',
}

export default function LanguageSelector() {
  const { language, setLanguage, t } = useLanguage()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-[var(--secondary)]"
        aria-label="Select language"
      >
        <Globe className="h-4 w-4" />
        <span>{languageLabels[language]}</span>
        <ChevronDown className="h-3.5 w-3.5" />
      </button>
      {open && (
        <div className="absolute right-0 top-full z-50 mt-1 w-40 overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--card)] shadow-lg animate-fade-in">
          {(Object.keys(languageLabels) as Language[]).map((lang) => (
            <button
              key={lang}
              onClick={() => {
                setLanguage(lang)
                setOpen(false)
              }}
              className={`flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm transition-colors hover:bg-[var(--secondary)] ${
                language === lang
                  ? 'font-semibold text-[var(--primary)]'
                  : 'text-[var(--foreground)]'
              }`}
            >
              <span className="w-6 font-mono text-xs uppercase">{lang}</span>
              {t(`lang.${lang}`)}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

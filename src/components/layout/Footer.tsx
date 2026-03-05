import { useLanguage } from '../../context/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="mt-auto border-t border-[var(--border)] bg-[var(--card)]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 sm:flex-row lg:px-8">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[var(--primary)]">
            <span className="text-sm font-bold text-[var(--primary-foreground)]">F</span>
          </div>
          <span className="font-semibold text-[var(--foreground)]">{t('app.name')}</span>
        </div>
        <p className="text-sm text-[var(--muted-foreground)]">
          &copy; {new Date().getFullYear()} {t('app.name')}. {t('footer.rights')}
        </p>
      </div>
    </footer>
  )
}

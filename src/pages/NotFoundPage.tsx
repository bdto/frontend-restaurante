import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

export default function NotFoundPage() {
  const { t } = useLanguage()

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <div className="text-7xl font-bold text-[var(--muted)]">404</div>
      <h1 className="text-2xl font-bold text-[var(--foreground)]">Page not found</h1>
      <p className="max-w-md text-[var(--muted-foreground)]">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        to="/"
        className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[var(--primary)] px-6 py-2.5 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:opacity-90"
      >
        <Home className="h-4 w-4" />
        {t('nav.home')}
      </Link>
    </div>
  )
}

import type { Product } from '../../types'
import { useLanguage } from '../../context/LanguageContext'
import ProductCard from './ProductCard'
import { PackageOpen } from 'lucide-react'

interface ProductGridProps {
  products: Product[]
  loading: boolean
}

export default function ProductGrid({ products, loading }: ProductGridProps) {
  const { t } = useLanguage()

  if (loading) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="animate-pulse overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--card)]">
            <div className="aspect-[4/3] bg-[var(--muted)]" />
            <div className="flex flex-col gap-3 p-4">
              <div className="flex justify-between">
                <div className="h-5 w-32 rounded bg-[var(--muted)]" />
                <div className="h-5 w-16 rounded bg-[var(--muted)]" />
              </div>
              <div className="h-4 w-full rounded bg-[var(--muted)]" />
              <div className="h-10 w-full rounded-lg bg-[var(--muted)]" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
        <PackageOpen className="h-12 w-12 text-[var(--muted-foreground)]" />
        <p className="text-lg font-medium text-[var(--muted-foreground)]">{t('product.empty')}</p>
      </div>
    )
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}

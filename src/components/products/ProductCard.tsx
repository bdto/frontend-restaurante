import { ShoppingCart } from 'lucide-react'
import type { Product } from '../../types'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'
import { useLanguage } from '../../context/LanguageContext'
import { useNavigate } from 'react-router-dom'

interface ProductCardProps {
  product: Product
}

const categoryImages: Record<string, string> = {
  HAMBURGUESAS: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
  PIZZAS: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop',
  BEBIDAS: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&h=300&fit=crop',
  ACOMPANAMIENTOS: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=300&fit=crop',
}

export default function ProductCard({ product }: ProductCardProps) {
  const { isAuthenticated } = useAuth()
  const { addItem } = useCart()
  const { t } = useLanguage()
  const navigate = useNavigate()

  const handleAdd = () => {
    if (!isAuthenticated) {
      navigate('/login')
      return
    }
    addItem(product)
  }

  const imageUrl = product.imageUrl?.startsWith('http') && !product.imageUrl.includes('example.com')
    ? product.imageUrl
    : categoryImages[product.category] || categoryImages.HAMBURGUESAS

  return (
    <div className="group overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--card)] shadow-sm transition-shadow hover:shadow-md animate-fade-in">
      <div className="relative aspect-[4/3] overflow-hidden bg-[var(--muted)]">
        <img
          src={imageUrl}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          crossOrigin="anonymous"
          loading="lazy"
        />
        {!product.available && (
          <div className="absolute inset-0 flex items-center justify-center bg-[var(--foreground)]/60">
            <span className="rounded-full bg-[var(--card)] px-3 py-1 text-sm font-medium text-[var(--foreground)]">
              {t('product.unavailable')}
            </span>
          </div>
        )}
        <div className="absolute left-3 top-3">
          <span className="rounded-full bg-[var(--card)]/90 px-2.5 py-1 text-xs font-medium text-[var(--foreground)] backdrop-blur-sm">
            {t(`categories.${product.category}`)}
          </span>
        </div>
      </div>
      <div className="flex flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-base font-semibold text-[var(--foreground)] leading-tight">
            {product.name}
          </h3>
          <span className="shrink-0 text-lg font-bold text-[var(--primary)]">
            ${product.price.toFixed(2)}
          </span>
        </div>
        <p className="line-clamp-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
          {product.description}
        </p>
        <button
          onClick={handleAdd}
          disabled={!product.available}
          className="flex items-center justify-center gap-2 rounded-lg bg-[var(--primary)] px-4 py-2.5 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ShoppingCart className="h-4 w-4" />
          {t('product.add')}
        </button>
      </div>
    </div>
  )
}

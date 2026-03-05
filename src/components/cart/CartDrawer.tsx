import { X, ShoppingBag } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { useLanguage } from '../../context/LanguageContext'
import { useAuth } from '../../context/AuthContext'
import { orderService } from '../../services/orderService'
import { showToast } from '../ui/Toast'
import CartItemComponent from './CartItem'
import LoadingSpinner from '../ui/LoadingSpinner'

export default function CartDrawer() {
  const { items, totalPrice, isOpen, setIsOpen, clearCart } = useCart()
  const { t, language } = useLanguage()
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  const handleCheckout = async () => {
    if (!isAuthenticated) {
      setIsOpen(false)
      navigate('/login')
      return
    }

    setLoading(true)
    try {
      for (const item of items) {
        await orderService.create(
          { productId: item.product.id, quantity: item.quantity },
          language
        )
      }
      clearCart()
      setIsOpen(false)
      showToast(t('order.title'), 'success')
      navigate('/orders')
    } catch {
      showToast(t('error.generic'), 'error')
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-[var(--foreground)]/40 backdrop-blur-sm"
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />
      <aside className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-[var(--card)] shadow-2xl animate-slide-in-right">
        <div className="flex items-center justify-between border-b border-[var(--border)] px-6 py-4">
          <h2 className="flex items-center gap-2 text-lg font-bold text-[var(--foreground)]">
            <ShoppingBag className="h-5 w-5" />
            {t('cart.title')}
          </h2>
          <button
            onClick={() => setIsOpen(false)}
            className="rounded-lg p-2 transition-colors hover:bg-[var(--secondary)]"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
              <ShoppingBag className="h-12 w-12 text-[var(--muted-foreground)]" />
              <p className="text-[var(--muted-foreground)]">{t('cart.empty')}</p>
              <button
                onClick={() => setIsOpen(false)}
                className="rounded-lg bg-[var(--secondary)] px-4 py-2 text-sm font-medium text-[var(--secondary-foreground)] transition-colors hover:bg-[var(--muted)]"
              >
                {t('cart.continue')}
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {items.map((item) => (
                <CartItemComponent key={item.product.id} item={item} />
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[var(--border)] px-6 py-4">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-base font-semibold text-[var(--foreground)]">{t('cart.total')}</span>
              <span className="text-xl font-bold text-[var(--primary)]">${totalPrice.toFixed(2)}</span>
            </div>
            <button
              onClick={handleCheckout}
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--primary)] px-4 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:opacity-90 disabled:opacity-50"
            >
              {loading ? <LoadingSpinner size="sm" /> : t('cart.checkout')}
            </button>
          </div>
        )}
      </aside>
    </>
  )
}

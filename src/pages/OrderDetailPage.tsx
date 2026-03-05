import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { orderService } from '../services/orderService'
import type { OrderResponse, OrderStatus } from '../types'
import OrderTracker from '../components/orders/OrderTracker'
import LoadingSpinner from '../components/ui/LoadingSpinner'
import ErrorMessage from '../components/ui/ErrorMessage'
import { ArrowLeft, Package, Hash, Calendar, ShoppingBag, DollarSign } from 'lucide-react'

export default function OrderDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { t, language } = useLanguage()
  const [order, setOrder] = useState<OrderResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchOrder = async () => {
      if (!id) return
      try {
        const res = await orderService.getById(Number(id), language)
        setOrder(res.data)
      } catch {
        setError(t('error.generic'))
      } finally {
        setLoading(false)
      }
    }
    fetchOrder()
  }, [id, language, t])

  const handleStatusUpdate = (status: OrderStatus) => {
    setOrder((prev) => (prev ? { ...prev, status } : prev))
  }

  const formatDate = (dateStr: string) => {
    try {
      return new Date(dateStr).toLocaleDateString(undefined, {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    } catch {
      return dateStr
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (error || !order) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8">
        <ErrorMessage message={error || t('error.generic')} />
        <Link
          to="/orders"
          className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[var(--primary)] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          {t('order.title')}
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 lg:px-8 lg:py-12">
      <Link
        to="/orders"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
      >
        <ArrowLeft className="h-4 w-4" />
        {t('order.title')}
      </Link>

      <h1 className="mb-6 text-2xl font-bold text-[var(--foreground)]">
        {t('order.detail')} - #{order.id}
      </h1>

      {/* Tracker */}
      <div className="mb-6">
        <OrderTracker
          orderId={order.id}
          initialStatus={order.status}
          onStatusUpdate={handleStatusUpdate}
        />
      </div>

      {/* Order Info */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-6">
        <h2 className="mb-4 text-lg font-semibold text-[var(--foreground)]">{t('order.detail')}</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex items-center gap-3 rounded-lg bg-[var(--background)] p-3">
            <Hash className="h-5 w-5 text-[var(--muted-foreground)]" />
            <div>
              <p className="text-xs text-[var(--muted-foreground)]">{t('order.id')}</p>
              <p className="font-semibold text-[var(--foreground)]">{order.id}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-lg bg-[var(--background)] p-3">
            <Package className="h-5 w-5 text-[var(--muted-foreground)]" />
            <div>
              <p className="text-xs text-[var(--muted-foreground)]">{t('order.product')}</p>
              <p className="font-semibold text-[var(--foreground)]">{order.productName}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-lg bg-[var(--background)] p-3">
            <ShoppingBag className="h-5 w-5 text-[var(--muted-foreground)]" />
            <div>
              <p className="text-xs text-[var(--muted-foreground)]">{t('order.quantity')}</p>
              <p className="font-semibold text-[var(--foreground)]">{order.quantity}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-lg bg-[var(--background)] p-3">
            <DollarSign className="h-5 w-5 text-[var(--muted-foreground)]" />
            <div>
              <p className="text-xs text-[var(--muted-foreground)]">{t('order.total')}</p>
              <p className="text-lg font-bold text-[var(--primary)]">${order.total.toFixed(2)}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-lg bg-[var(--background)] p-3 sm:col-span-2">
            <Calendar className="h-5 w-5 text-[var(--muted-foreground)]" />
            <div>
              <p className="text-xs text-[var(--muted-foreground)]">{t('order.date')}</p>
              <p className="font-semibold text-[var(--foreground)]">{formatDate(order.createdAt)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

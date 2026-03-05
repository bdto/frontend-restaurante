import { useEffect, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { orderService } from '../services/orderService'
import type { OrderResponse } from '../types'
import OrderCard from '../components/orders/OrderCard'
import LoadingSpinner from '../components/ui/LoadingSpinner'
import { ClipboardList } from 'lucide-react'

export default function OrdersPage() {
  const { t, language } = useLanguage()
  const [orders, setOrders] = useState<OrderResponse[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await orderService.getMyOrders(language)
        setOrders(res.data || [])
      } catch {
        setOrders([])
      } finally {
        setLoading(false)
      }
    }
    fetchOrders()
  }, [language])

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 lg:px-8 lg:py-12">
      <h1 className="mb-8 text-2xl font-bold text-[var(--foreground)]">{t('order.title')}</h1>

      {orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--card)] py-16 text-center">
          <ClipboardList className="h-12 w-12 text-[var(--muted-foreground)]" />
          <p className="text-lg font-medium text-[var(--muted-foreground)]">{t('order.empty')}</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      )}
    </div>
  )
}

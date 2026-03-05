import { Link } from 'react-router-dom'
import type { OrderResponse } from '../../types'
import { useLanguage } from '../../context/LanguageContext'
import { cn } from '../../lib/utils'
import { Clock, Truck, CheckCircle, ChevronRight } from 'lucide-react'

interface OrderCardProps {
  order: OrderResponse
}

const statusConfig = {
  EN_PREPARACION: {
    icon: Clock,
    bgColor: 'bg-[var(--warning)]/10',
    textColor: 'text-[var(--warning)]',
    dotColor: 'bg-[var(--warning)]',
  },
  EN_CAMINO: {
    icon: Truck,
    bgColor: 'bg-[var(--primary)]/10',
    textColor: 'text-[var(--primary)]',
    dotColor: 'bg-[var(--primary)]',
  },
  ENTREGADO: {
    icon: CheckCircle,
    bgColor: 'bg-[var(--success)]/10',
    textColor: 'text-[var(--success)]',
    dotColor: 'bg-[var(--success)]',
  },
}

export default function OrderCard({ order }: OrderCardProps) {
  const { t } = useLanguage()
  const config = statusConfig[order.status] || statusConfig.EN_PREPARACION
  const StatusIcon = config.icon

  const formatDate = (dateStr: string) => {
    try {
      return new Date(dateStr).toLocaleDateString(undefined, {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    } catch {
      return dateStr
    }
  }

  return (
    <Link
      to={`/orders/${order.id}`}
      className="group flex items-center gap-4 rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm transition-shadow hover:shadow-md animate-fade-in"
    >
      <div className={cn('flex h-12 w-12 shrink-0 items-center justify-center rounded-xl', config.bgColor)}>
        <StatusIcon className={cn('h-5 w-5', config.textColor)} />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-center gap-2">
          <h3 className="truncate text-sm font-semibold text-[var(--foreground)]">
            {t('order.id')}{order.id} - {order.productName}
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--muted-foreground)]">
          <span>{t('order.quantity')}: {order.quantity}</span>
          <span>{formatDate(order.createdAt)}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className={cn('flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium', config.bgColor, config.textColor)}>
            <span className={cn('h-1.5 w-1.5 rounded-full', config.dotColor, order.status !== 'ENTREGADO' && 'animate-pulse-dot')} />
            {t(`status.${order.status}`)}
          </span>
        </div>
      </div>

      <div className="flex flex-col items-end gap-1">
        <span className="text-base font-bold text-[var(--primary)]">${order.total.toFixed(2)}</span>
        <ChevronRight className="h-4 w-4 text-[var(--muted-foreground)] transition-transform group-hover:translate-x-0.5" />
      </div>
    </Link>
  )
}

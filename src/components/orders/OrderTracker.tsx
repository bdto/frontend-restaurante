import { useEffect, useState, useRef } from 'react'
import type { OrderResponse, OrderStatus } from '../../types'
import { useLanguage } from '../../context/LanguageContext'
import { cn } from '../../lib/utils'
import { Clock, Truck, CheckCircle, Radio } from 'lucide-react'

interface OrderTrackerProps {
  orderId: number
  initialStatus: OrderStatus
  onStatusUpdate?: (status: OrderStatus) => void
}

const steps: Array<{
  status: OrderStatus
  icon: typeof Clock
}> = [
  { status: 'EN_PREPARACION', icon: Clock },
  { status: 'EN_CAMINO', icon: Truck },
  { status: 'ENTREGADO', icon: CheckCircle },
]

export default function OrderTracker({ orderId, initialStatus, onStatusUpdate }: OrderTrackerProps) {
  const { t } = useLanguage()
  const [currentStatus, setCurrentStatus] = useState<OrderStatus>(initialStatus)
  const [connected, setConnected] = useState(false)
  const eventSourceRef = useRef<EventSource | null>(null)

  useEffect(() => {
    setCurrentStatus(initialStatus)
  }, [initialStatus])

  useEffect(() => {
    const eventSource = new EventSource(`/api/orders/track/${orderId}`)
    eventSourceRef.current = eventSource

    eventSource.onopen = () => {
      setConnected(true)
    }

    eventSource.onmessage = (event) => {
      try {
        const data: OrderResponse = JSON.parse(event.data)
        setCurrentStatus(data.status)
        onStatusUpdate?.(data.status)
      } catch {
        // ignore parse errors
      }
    }

    eventSource.onerror = () => {
      setConnected(false)
    }

    return () => {
      eventSource.close()
    }
  }, [orderId, onStatusUpdate])

  const currentIndex = steps.findIndex((s) => s.status === currentStatus)

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-6">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-[var(--foreground)]">{t('order.track')}</h3>
        <span
          className={cn(
            'flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium',
            connected
              ? 'bg-[var(--success)]/10 text-[var(--success)]'
              : 'bg-[var(--muted)] text-[var(--muted-foreground)]'
          )}
        >
          <Radio className="h-3 w-3" />
          {connected ? 'Live' : 'Connecting...'}
        </span>
      </div>

      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const StepIcon = step.icon
          const isCompleted = index <= currentIndex
          const isActive = index === currentIndex
          const isLast = index === steps.length - 1

          return (
            <div key={step.status} className="flex flex-1 items-center">
              <div className="flex flex-col items-center gap-2">
                <div
                  className={cn(
                    'flex h-12 w-12 items-center justify-center rounded-full border-2 transition-colors',
                    isCompleted
                      ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]'
                      : 'border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)]',
                    isActive && 'ring-4 ring-[var(--primary)]/20'
                  )}
                >
                  <StepIcon className="h-5 w-5" />
                </div>
                <span
                  className={cn(
                    'text-center text-xs font-medium',
                    isCompleted ? 'text-[var(--foreground)]' : 'text-[var(--muted-foreground)]'
                  )}
                >
                  {t(`status.${step.status}`)}
                </span>
              </div>
              {!isLast && (
                <div className="mx-2 mb-6 h-0.5 flex-1">
                  <div
                    className={cn(
                      'h-full rounded transition-colors',
                      index < currentIndex ? 'bg-[var(--primary)]' : 'bg-[var(--border)]'
                    )}
                  />
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

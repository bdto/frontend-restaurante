import { useEffect, useState } from 'react'
import { CheckCircle, AlertCircle, X, Info } from 'lucide-react'

export interface ToastData {
  id: string
  message: string
  type: 'success' | 'error' | 'info'
}

let toastListeners: Array<(toast: ToastData) => void> = []

export function showToast(message: string, type: ToastData['type'] = 'info') {
  const toast: ToastData = { id: Date.now().toString(), message, type }
  toastListeners.forEach((listener) => listener(toast))
}

export default function ToastContainer() {
  const [toasts, setToasts] = useState<ToastData[]>([])

  useEffect(() => {
    const listener = (toast: ToastData) => {
      setToasts((prev) => [...prev, toast])
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== toast.id))
      }, 4000)
    }
    toastListeners.push(listener)
    return () => {
      toastListeners = toastListeners.filter((l) => l !== listener)
    }
  }, [])

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }

  const icons = {
    success: <CheckCircle className="h-4.5 w-4.5 text-[var(--success)]" />,
    error: <AlertCircle className="h-4.5 w-4.5 text-[var(--destructive)]" />,
    info: <Info className="h-4.5 w-4.5 text-[var(--primary)]" />,
  }

  const borderColors = {
    success: 'border-l-[var(--success)]',
    error: 'border-l-[var(--destructive)]',
    info: 'border-l-[var(--primary)]',
  }

  return (
    <div className="fixed right-4 top-4 z-[100] flex flex-col gap-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`flex items-center gap-3 rounded-lg border border-[var(--border)] border-l-4 ${borderColors[toast.type]} bg-[var(--card)] px-4 py-3 shadow-lg animate-slide-in-right`}
        >
          {icons[toast.type]}
          <p className="text-sm text-[var(--foreground)]">{toast.message}</p>
          <button
            onClick={() => removeToast(toast.id)}
            className="ml-2 shrink-0 rounded p-0.5 transition-colors hover:bg-[var(--secondary)]"
            aria-label="Close notification"
          >
            <X className="h-3.5 w-3.5 text-[var(--muted-foreground)]" />
          </button>
        </div>
      ))}
    </div>
  )
}

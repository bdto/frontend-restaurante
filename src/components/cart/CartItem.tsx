import { Minus, Plus, Trash2 } from 'lucide-react'
import type { CartItem as CartItemType } from '../../types'
import { useCart } from '../../context/CartContext'

interface CartItemProps {
  item: CartItemType
}

const categoryImages: Record<string, string> = {
  HAMBURGUESAS: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=100&h=100&fit=crop',
  PIZZAS: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=100&h=100&fit=crop',
  BEBIDAS: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=100&h=100&fit=crop',
  ACOMPANAMIENTOS: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=100&h=100&fit=crop',
}

export default function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCart()

  const imageUrl = item.product.imageUrl?.startsWith('http') && !item.product.imageUrl.includes('example.com')
    ? item.product.imageUrl
    : categoryImages[item.product.category] || categoryImages.HAMBURGUESAS

  return (
    <div className="flex gap-3 rounded-lg border border-[var(--border)] bg-[var(--background)] p-3">
      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-[var(--muted)]">
        <img
          src={imageUrl}
          alt={item.product.name}
          className="h-full w-full object-cover"
          crossOrigin="anonymous"
          loading="lazy"
        />
      </div>
      <div className="flex flex-1 flex-col gap-1">
        <div className="flex items-start justify-between">
          <h4 className="text-sm font-semibold text-[var(--foreground)] leading-tight">{item.product.name}</h4>
          <button
            onClick={() => removeItem(item.product.id)}
            className="shrink-0 rounded p-1 text-[var(--muted-foreground)] transition-colors hover:bg-[var(--destructive)]/10 hover:text-[var(--destructive)]"
            aria-label="Remove item"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
        <span className="text-sm font-bold text-[var(--primary)]">
          ${(item.product.price * item.quantity).toFixed(2)}
        </span>
        <div className="mt-auto flex items-center gap-2">
          <button
            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
            className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border)] transition-colors hover:bg-[var(--secondary)]"
            aria-label="Decrease quantity"
          >
            <Minus className="h-3 w-3" />
          </button>
          <span className="min-w-[1.5rem] text-center text-sm font-medium">{item.quantity}</span>
          <button
            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
            className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border)] transition-colors hover:bg-[var(--secondary)]"
            aria-label="Increase quantity"
          >
            <Plus className="h-3 w-3" />
          </button>
        </div>
      </div>
    </div>
  )
}

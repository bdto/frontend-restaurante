import { useLanguage } from '../../context/LanguageContext'
import type { ProductCategory } from '../../types'
import { cn } from '../../lib/utils'

const categories: Array<ProductCategory | 'ALL'> = [
  'ALL',
  'HAMBURGUESAS',
  'PIZZAS',
  'BEBIDAS',
  'ACOMPANAMIENTOS',
]

interface CategoryFilterProps {
  selected: string
  onSelect: (category: string) => void
}

export default function CategoryFilter({ selected, onSelect }: CategoryFilterProps) {
  const { t } = useLanguage()

  const getLabel = (cat: string) => {
    if (cat === 'ALL') return t('categories.all')
    return t(`categories.${cat}`)
  }

  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={cn(
            'rounded-full px-4 py-2 text-sm font-medium transition-colors',
            selected === cat
              ? 'bg-[var(--primary)] text-[var(--primary-foreground)]'
              : 'bg-[var(--secondary)] text-[var(--secondary-foreground)] hover:bg-[var(--muted)]'
          )}
        >
          {getLabel(cat)}
        </button>
      ))}
    </div>
  )
}

import { useEffect, useState, useCallback } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { productService } from '../services/productService'
import type { Product } from '../types'
import ProductGrid from '../components/products/ProductGrid'
import CategoryFilter from '../components/products/CategoryFilter'
import SearchBar from '../components/products/SearchBar'
import { ArrowRight } from 'lucide-react'

export default function HomePage() {
  const { t, language } = useLanguage()
  const [products, setProducts] = useState<Product[]>([])
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('ALL')
  const [searchQuery, setSearchQuery] = useState('')

  const fetchProducts = useCallback(async () => {
    setLoading(true)
    try {
      const res = await productService.getAll()
      setProducts(res.data || [])
    } catch {
      setProducts([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  useEffect(() => {
    let result = products

    if (selectedCategory !== 'ALL') {
      result = result.filter((p) => p.category === selectedCategory)
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
      )
    }

    setFilteredProducts(result)
  }, [products, selectedCategory, searchQuery])

  const handleCategoryChange = async (category: string) => {
    setSelectedCategory(category)
    if (category === 'ALL') {
      return
    }
    try {
      const res = await productService.getByCategory(category, language)
      if (res.data) {
        setProducts((prev) => {
          const other = prev.filter((p) => p.category !== category)
          return [...other, ...res.data]
        })
      }
    } catch {
      // fallback to local filter
    }
  }

  const handleSearch = async (query: string) => {
    setSearchQuery(query)
    if (query.trim().length >= 2) {
      try {
        const res = await productService.searchByName(query, language)
        if (res.data && res.data.length > 0) {
          setProducts((prev) => {
            const ids = new Set(res.data.map((p: Product) => p.id))
            const other = prev.filter((p) => !ids.has(p.id))
            return [...other, ...res.data]
          })
        }
      } catch {
        // fallback to local filter
      }
    }
  }

  const scrollToMenu = () => {
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[var(--foreground)]">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&h=600&fit=crop"
            alt=""
            className="h-full w-full object-cover"
            crossOrigin="anonymous"
          />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-20 lg:px-8 lg:py-28">
          <div className="max-w-2xl">
            <h1 className="text-balance text-4xl font-bold tracking-tight text-[var(--card)] sm:text-5xl lg:text-6xl">
              {t('hero.title')}
            </h1>
            <p className="mt-4 text-pretty text-lg text-[var(--card)]/70 sm:text-xl">
              {t('hero.subtitle')}
            </p>
            <button
              onClick={scrollToMenu}
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[var(--primary)] px-6 py-3 text-base font-semibold text-[var(--primary-foreground)] transition-colors hover:opacity-90"
            >
              {t('hero.cta')}
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-16">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <CategoryFilter selected={selectedCategory} onSelect={handleCategoryChange} />
          <div className="w-full sm:w-72">
            <SearchBar value={searchQuery} onChange={handleSearch} />
          </div>
        </div>

        <ProductGrid products={filteredProducts} loading={loading} />
      </section>
    </div>
  )
}

import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { fetchAllProducts, CATEGORIES } from '../api/products.js'
import ProductCard from '../components/ProductCard.jsx'

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low → High' },
  { value: 'price-desc', label: 'Price: High → Low' },
  { value: 'top-rated', label: 'Top Rated' },
  { value: 'lowest-rated', label: 'Lowest Rated' },
]

export default function Shop() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchParams, setSearchParams] = useSearchParams()

  const [query, setQuery] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [category, setCategory] = useState(searchParams.get('category') || 'All Categories')
  const [sort, setSort] = useState(
    searchParams.get('sort') === 'top-rated' ? 'top-rated' : 'featured',
  )
  const [categoryOpen, setCategoryOpen] = useState(false)
  const [sortOpen, setSortOpen] = useState(false)

  useEffect(() => {
    fetchAllProducts()
      .then(setProducts)
      .finally(() => setLoading(false))
  }, [])

  const suggestions = useMemo(() => {
    if (!query.trim()) return []
    return products
      .filter((p) => p.title.toLowerCase().includes(query.toLowerCase()))
      .slice(0, 6)
  }, [query, products])

  const filtered = useMemo(() => {
    let result = [...products]

    if (category !== 'All Categories') {
      result = result.filter((p) => p.category === category)
    }
    if (query.trim()) {
      result = result.filter((p) => p.title.toLowerCase().includes(query.toLowerCase()))
    }

    switch (sort) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        result.sort((a, b) => b.price - a.price)
        break
      case 'top-rated':
        result.sort((a, b) => b.rating.rate - a.rating.rate)
        break
      case 'lowest-rated':
        result.sort((a, b) => a.rating.rate - b.rating.rate)
        break
      default:
        break
    }
    return result
  }, [products, category, query, sort])

  function clearFilters() {
    setQuery('')
    setCategory('All Categories')
    setSort('featured')
    setSearchParams({})
  }

  const hasActiveFilters = query.trim() || category !== 'All Categories' || sort !== 'featured'

  if (loading) {
    return <div className="min-h-screen bg-black flex items-center justify-center text-gray-500">Loading products…</div>
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-4xl font-extrabold mb-2">All Products</h1>
      <p className="text-gray-400 mb-6">
        {filtered.length} products found
        {category !== 'All Categories' && <span className="text-accent"> in {category}</span>}
      </p>

      <div className="border border-base-border rounded-2xl p-4 mb-8">
        <div className="flex flex-col lg:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Search products..."
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setShowSuggestions(true)
              }}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
              className="w-full bg-black border border-base-border rounded-full pl-10 pr-10 py-3 outline-none focus:border-accent"
            />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">🔍</span>
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
              >
                ✕
              </button>
            )}

            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute z-20 top-full mt-2 w-full bg-base-card border border-base-border rounded-xl overflow-hidden">
                {suggestions.map((s) => (
                  <button
                    key={s.id}
                    onMouseDown={() => {
                      setQuery(s.title)
                      setShowSuggestions(false)
                    }}
                    className="w-full flex items-center justify-between px-4 py-3 hover:bg-white/5 text-left"
                  >
                    <span className="text-sm truncate">{s.title}</span>
                    <span className="text-gray-500 text-xs">✕</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Category dropdown */}
          <Dropdown
            label={category === 'All Categories' ? 'All Categories' : category}
            open={categoryOpen}
            setOpen={setCategoryOpen}
            highlighted={category !== 'All Categories'}
          >
            {['All Categories', ...CATEGORIES].map((c) => (
              <DropdownItem
                key={c}
                active={category === c}
                onClick={() => {
                  setCategory(c)
                  setCategoryOpen(false)
                }}
              >
                {c}
              </DropdownItem>
            ))}
          </Dropdown>

          {/* Sort dropdown */}
          <Dropdown
            label={SORT_OPTIONS.find((o) => o.value === sort)?.label}
            open={sortOpen}
            setOpen={setSortOpen}
          >
            {SORT_OPTIONS.map((o) => (
              <DropdownItem
                key={o.value}
                active={sort === o.value}
                onClick={() => {
                  setSort(o.value)
                  setSortOpen(false)
                }}
              >
                {o.label}
              </DropdownItem>
            ))}
          </Dropdown>

          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="border border-red-500/40 text-red-400 px-5 py-3 rounded-full hover:bg-red-500/10 whitespace-nowrap"
            >
              ✕ Clear
            </button>
          )}
        </div>

        {category !== 'All Categories' && (
          <div className="flex gap-2 mt-3">
            <span className="bg-accent/10 text-accent text-sm px-3 py-1 rounded-full flex items-center gap-2">
              {category.toLowerCase()}
              <button onClick={() => setCategory('All Categories')}>✕</button>
            </span>
          </div>
        )}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-gray-500 py-20">No products match your filters.</p>
      )}
    </div>
  )
}

function Dropdown({ label, open, setOpen, children, highlighted }) {
  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className={`flex items-center justify-between gap-3 min-w-[180px] border rounded-full px-5 py-3 whitespace-nowrap ${
          highlighted || open ? 'border-accent' : 'border-base-border'
        }`}
      >
        {label} <span className="text-xs">▾</span>
      </button>
      {open && (
        <div className="absolute z-20 top-full mt-2 w-full min-w-[200px] bg-base-card border border-base-border rounded-xl overflow-hidden right-0">
          {children}
        </div>
      )}
    </div>
  )
}

function DropdownItem({ children, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-4 py-3 text-sm ${
        active ? 'bg-accent text-black font-semibold' : 'hover:bg-white/5'
      }`}
    >
      {children}
    </button>
  )
}

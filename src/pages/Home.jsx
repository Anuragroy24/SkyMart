import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { fetchAllProducts, CATEGORIES } from '../api/products.js'
import { useAuth } from '../context/AuthContext.jsx'
import { useCart } from '../context/CartContext.jsx'

const CATEGORY_ICONS = {
  Electronics: '💻',
  Clothing: '👕',
  Furniture: '🪑',
  Home: '🏠',
  Sports: '🏀',
  Accessories: '💍',
}

export default function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()
  const { cartCount, cartTotal, addToCart } = useCart()
  const navigate = useNavigate()

  useEffect(() => {
    fetchAllProducts()
      .then(setProducts)
      .finally(() => setLoading(false))
  }, [])

  const topRated = useMemo(
    () => [...products].sort((a, b) => b.rating.rate - a.rating.rate).slice(0, 5),
    [products],
  )
  const newArrivals = useMemo(() => products.slice(-5).reverse(), [products])

  const categoryCounts = useMemo(() => {
    const counts = {}
    CATEGORIES.forEach((c) => (counts[c] = 0))
    products.forEach((p) => {
      if (counts[p.category] !== undefined) counts[p.category]++
    })
    return counts
  }, [products])

  const topRatedCount = useMemo(
    () => products.filter((p) => p.rating.rate >= 4.5).length,
    [products],
  )

  if (loading) {
    return <div className="min-h-screen bg-black flex items-center justify-center text-gray-500">Loading products…</div>
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {/* Section 1: Greeting */}
      <div className="border border-base-border rounded-2xl p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
        <div>
          <p className="text-accent text-sm font-medium mb-2">☀️ GOOD MORNING</p>
          <h1 className="text-4xl font-extrabold mb-3">
            Welcome back, <span className="text-accent">{user?.name?.split(' ')[0] || 'there'}!</span>
          </h1>
          <p className="text-gray-400 max-w-xl mb-6">
            Discover today's picks — hand-curated products across electronics, fashion, and more.
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => navigate('/shop')}
              className="bg-accent text-black font-semibold px-6 py-3 rounded-full hover:bg-accent-dark transition-colors"
            >
              Shop Now →
            </button>
            <button
              onClick={() => navigate('/shop')}
              className="border border-base-border px-6 py-3 rounded-full hover:border-accent transition-colors"
            >
              View All Products
            </button>
          </div>
        </div>
        <div className="flex md:flex-col gap-3">
          <div className="border border-base-border rounded-xl px-5 py-3 text-center">
            <p className="font-bold text-accent">{products.length}+</p>
            <p className="text-xs text-gray-500">Products Available</p>
          </div>
          <div className="border border-base-border rounded-xl px-5 py-3 text-center">
            <p className="font-bold">Free</p>
            <p className="text-xs text-gray-500">Delivery on ₹999+</p>
          </div>
        </div>
      </div>

      {/* Section 2: Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        <StatCard icon="📦" value={cartCount} label="Cart Items" sub="In your bag" />
        <StatCard icon="📈" value={`$${cartTotal.toFixed(2)}`} label="Cart Value" sub="Ready to checkout" />
        <StatCard icon="⭐" value={topRatedCount} label="Top Products" sub="Highly rated" />
        <StatCard icon="🏷️" value={CATEGORIES.length} label="Categories" sub="To explore" />
      </div>

      {/* Section 3: Shop by category */}
      <div className="mb-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Shop by Category</h2>
          <button onClick={() => navigate('/shop')} className="text-accent text-sm font-semibold">
            View All →
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => navigate(`/shop?category=${encodeURIComponent(cat)}`)}
              className="bg-white text-black rounded-2xl p-5 flex flex-col items-center gap-2 hover:-translate-y-1 transition-transform"
            >
              <span className="text-2xl">{CATEGORY_ICONS[cat]}</span>
              <span className="font-semibold text-sm">{cat}</span>
              <span className="text-xs text-gray-500">{categoryCounts[cat]} items</span>
            </button>
          ))}
        </div>
      </div>

      {/* Section 4: Top rated + New arrivals */}
      <div className="grid md:grid-cols-2 gap-6 mb-10">
        <ProductListPanel
          title="Top Rated"
          icon="⭐"
          items={topRated}
          onSeeAll={() => navigate('/shop?sort=top-rated')}
          onAdd={addToCart}
        />
        <ProductListPanel
          title="New Arrivals"
          icon="✨"
          items={newArrivals}
          onSeeAll={() => navigate('/shop')}
          onAdd={addToCart}
        />
      </div>

      {/* Feature strip */}
      <div className="grid md:grid-cols-3 gap-4">
        <FeatureCard icon="⚡" title="Fast Delivery" sub="Same-day on select items" />
        <FeatureCard icon="🛡️" title="Secure Payments" sub="100% encrypted checkout" />
        <FeatureCard icon="🏷️" title="Best Prices" sub="Price-match guarantee" />
      </div>
    </div>
  )
}

function StatCard({ icon, value, label, sub }) {
  return (
    <div className="border border-base-border rounded-2xl p-5">
      <span className="text-xl">{icon}</span>
      <p className="text-2xl font-bold mt-2">{value}</p>
      <p className="text-sm text-gray-300">{label}</p>
      <p className="text-xs text-gray-500">{sub}</p>
    </div>
  )
}

function FeatureCard({ icon, title, sub }) {
  return (
    <div className="border border-base-border rounded-2xl p-5 flex items-center gap-3">
      <span className="text-xl">{icon}</span>
      <div>
        <p className="font-semibold">{title}</p>
        <p className="text-xs text-gray-500">{sub}</p>
      </div>
    </div>
  )
}

function ProductListPanel({ title, icon, items, onSeeAll, onAdd }) {
  return (
    <div className="bg-white text-black rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold flex items-center gap-2">
          <span className="text-accent">{icon}</span> {title}
        </h3>
        <button onClick={onSeeAll} className="text-xs font-semibold text-gray-600 hover:text-black">
          See all →
        </button>
      </div>
      <div className="flex flex-col gap-3">
        {items.map((item) => (
          <div key={item.id} className="flex items-center gap-3 border-b border-gray-100 pb-3 last:border-0 last:pb-0">
            <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden shrink-0">
              <img src={item.image} alt={item.title} className="max-h-full max-w-full object-contain" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{item.title}</p>
              <p className="text-accent-dark text-sm font-bold">${item.price.toFixed(2)}</p>
            </div>
            <button
              onClick={() => onAdd(item, true)}
              className="w-8 h-8 rounded-full bg-black text-accent flex items-center justify-center hover:bg-gray-800 shrink-0"
              aria-label={`Add ${item.title} to cart`}
            >
              🛒
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

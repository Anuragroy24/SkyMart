import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { fetchAllProducts } from '../api/products.js'
import { useCart } from '../context/CartContext.jsx'
import ProductCard from '../components/ProductCard.jsx'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAllProducts()
      .then(setProducts)
      .finally(() => setLoading(false))
  }, [])

  const product = useMemo(
    () => products.find((p) => String(p.id) === id),
    [products, id],
  )

  const related = useMemo(() => {
    if (!product) return []
    return products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 5)
  }, [products, product])

  function goNext() {
    const idx = products.findIndex((p) => String(p.id) === id)
    const next = products[(idx + 1) % products.length]
    navigate(`/product/${next.id}`)
  }

  if (loading) {
    return <div className="min-h-screen bg-black flex items-center justify-center text-gray-500">Loading…</div>
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center gap-4 text-gray-400">
        <p>Product not found.</p>
        <Link to="/shop" className="text-accent font-semibold">← Back to Shop</Link>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <Link to="/shop" className="hover:text-white flex items-center gap-1">← Products</Link>
        <span>/</span>
        <span>{product.category}</span>
        <span>/</span>
        <span className="text-white truncate max-w-[200px]">{product.title}</span>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        <div className="bg-white rounded-2xl h-[480px] flex items-center justify-center p-8">
          <img src={product.image} alt={product.title} className="max-h-full max-w-full object-contain" />
        </div>

        <div>
          <span className="bg-accent/10 text-accent text-xs font-semibold px-3 py-1 rounded-full">
            {product.category}
          </span>
          <h1 className="text-4xl font-extrabold mt-4 mb-3">{product.title}</h1>
          <div className="flex items-center gap-2 text-accent mb-6">
            {'★'.repeat(Math.round(product.rating.rate))}
            {'☆'.repeat(5 - Math.round(product.rating.rate))}
            <span className="text-white font-semibold">{product.rating.rate}</span>
            <span className="text-gray-500">({product.rating.count} reviews)</span>
          </div>

          <p className="text-4xl font-bold text-accent border-y border-base-border py-5 mb-5">
            ${product.price.toFixed(2)}
          </p>

          <p className="text-gray-400 leading-relaxed mb-6">{product.description}</p>

          <div className="flex gap-3 mb-5">
            <button
              onClick={() => addToCart(product)}
              className="flex-1 bg-accent text-black font-semibold py-4 rounded-full hover:bg-accent-dark transition-colors flex items-center justify-center gap-2"
            >
              🛒 Add to Cart
            </button>
            <button className="w-14 h-14 border border-base-border rounded-full flex items-center justify-center hover:border-accent">
              ♡
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-6">
            <InfoBox icon="🚚" title="Free Delivery" sub="On orders $50+" />
            <InfoBox icon="🛡️" title="Secure Pay" sub="256-bit SSL" />
            <InfoBox icon="↺" title="Easy Returns" sub="30-day policy" />
          </div>

          <button
            onClick={goNext}
            className="w-full bg-accent text-black font-semibold py-4 rounded-full hover:bg-accent-dark transition-colors flex items-center justify-center gap-2"
          >
            Next ›
          </button>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-6">Related Products</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function InfoBox({ icon, title, sub }) {
  return (
    <div className="border border-base-border rounded-xl p-3 text-center">
      <p className="text-accent">{icon}</p>
      <p className="text-xs font-semibold mt-1">{title}</p>
      <p className="text-[11px] text-gray-500">{sub}</p>
    </div>
  )
}

import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function ProductCard({ product }) {
  const navigate = useNavigate()
  const { addToCart } = useCart()

  return (
    <div
      onClick={() => navigate(`/product/${product.id}`)}
      className="bg-white rounded-2xl overflow-hidden cursor-pointer group flex flex-col"
    >
      <div className="h-56 bg-gray-100 flex items-center justify-center overflow-hidden relative">
        <span className="absolute top-3 left-3 bg-gray-800 text-white text-xs px-3 py-1 rounded-full">
          {product.category}
        </span>
        <img
          src={product.image}
          alt={product.title}
          className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="bg-black p-4 flex flex-col gap-2 flex-1">
        <p className="text-xs text-gray-500">{product.category}</p>
        <h3 className="font-semibold text-white leading-snug line-clamp-2 min-h-[2.5rem]">
          {product.title}
        </h3>
        <div className="flex items-center gap-1 text-sm text-accent border-b border-base-border pb-2">
          {'★'.repeat(Math.round(product.rating.rate))}
          {'☆'.repeat(5 - Math.round(product.rating.rate))}
          <span className="text-gray-500 ml-1">({product.rating.count})</span>
        </div>
        <div className="flex items-center justify-between mt-auto pt-1">
          <span className="text-xl font-bold text-accent">${product.price.toFixed(2)}</span>
          <button
            onClick={(e) => {
              e.stopPropagation()
              addToCart(product)
            }}
            className="flex items-center gap-1 bg-accent text-black font-semibold text-sm px-4 py-2 rounded-full hover:bg-accent-dark transition-colors"
          >
            🛒 Add
          </button>
        </div>
      </div>
    </div>
  )
}

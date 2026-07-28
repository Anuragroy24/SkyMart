import { useCart } from '../context/CartContext.jsx'

export default function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, updateQty, removeFromCart, cartTotal, checkout, clearCart } =
    useCart()

  if (!isCartOpen) return null

  return (
    <div className="fixed inset-0 z-[90]">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => setIsCartOpen(false)}
      />
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-black border-l border-base-border flex flex-col animate-[slideIn_0.25s_ease-out]">
        <div className="flex items-center justify-between px-6 py-5 border-b border-base-border">
          <div className="flex items-center gap-2">
            <span className="text-accent text-xl">🛍️</span>
            <h2 className="text-xl font-bold">Cart</h2>
            <span className="bg-accent text-black text-xs font-semibold px-2 py-0.5 rounded-full">
              {cart.length} items
            </span>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="text-gray-400 hover:text-white text-xl"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
          {cart.length === 0 && (
            <p className="text-gray-500 text-center mt-10">Your cart is empty.</p>
          )}
          {cart.map((item) => (
            <div
              key={item.id}
              className="border border-base-border rounded-2xl p-4 flex gap-4 items-center"
            >
              <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center overflow-hidden shrink-0">
                <img src={item.image} alt={item.title} className="max-h-full max-w-full object-contain" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold truncate">{item.title}</p>
                <p className="text-accent font-bold">${item.price.toFixed(2)}</p>
                <p className="text-xs text-gray-500">${item.price.toFixed(2)} each</p>
                <div className="flex items-center gap-3 mt-2">
                  <button
                    onClick={() => updateQty(item.id, -1)}
                    className="w-7 h-7 rounded-md border border-base-border flex items-center justify-center hover:border-accent"
                  >
                    −
                  </button>
                  <span className="font-semibold">{item.qty}</span>
                  <button
                    onClick={() => updateQty(item.id, 1)}
                    className="w-7 h-7 rounded-md border border-base-border flex items-center justify-center hover:border-accent"
                  >
                    +
                  </button>
                </div>
              </div>
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-500 hover:text-red-400"
                aria-label="Remove item"
              >
                🗑
              </button>
            </div>
          ))}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-base-border p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-400">Total</span>
              <span className="text-2xl font-bold">${cartTotal.toFixed(2)}</span>
            </div>
            <button
              onClick={checkout}
              className="w-full bg-accent text-black font-semibold py-3 rounded-full hover:bg-accent-dark transition-colors mb-3"
            >
              Checkout →
            </button>
            <button
              onClick={clearCart}
              className="w-full text-gray-500 hover:text-gray-300 text-sm"
            >
              Clear cart
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

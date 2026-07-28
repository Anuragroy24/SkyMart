import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useCart } from '../context/CartContext.jsx'

export default function Navbar() {
  const { user, logout } = useAuth()
  const { cartCount, setIsCartOpen } = useCart()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/signin')
  }

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive ? 'text-accent' : 'text-gray-300 hover:text-white'
    }`

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur border-b border-base-border">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <NavLink to="/" className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center text-black font-bold">
            ⚡
          </span>
          <span className="text-lg font-bold">
            Sky<span className="text-accent">Mart</span>
          </span>
        </NavLink>

        <nav className="hidden md:flex items-center gap-8">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/shop" className={linkClass}>Shop</NavLink>
          <NavLink to="/about" className={linkClass}>About</NavLink>
        </nav>

        <div className="flex items-center gap-3">
          {user && (
            <div className="hidden sm:flex items-center gap-2 bg-base-card border border-base-border rounded-full pl-1 pr-3 py-1">
              <span className="w-6 h-6 rounded-full bg-accent text-black text-xs font-bold flex items-center justify-center">
                {user.name?.[0]?.toUpperCase() || 'U'}
              </span>
              <span className="text-sm">{user.name}</span>
            </div>
          )}

          <button
            onClick={() => setIsCartOpen(true)}
            className="relative w-10 h-10 rounded-full border border-base-border flex items-center justify-center hover:border-accent transition-colors"
            aria-label="Open cart"
          >
            🛒
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-accent text-black text-[11px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          {user && (
            <button
              onClick={handleLogout}
              className="w-10 h-10 rounded-full border border-base-border flex items-center justify-center hover:border-accent transition-colors"
              aria-label="Logout"
              title="Logout"
            >
              ↪
            </button>
          )}
        </div>
      </div>
    </header>
  )
}

import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function SignIn() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    setError('')
    const result = login(form)
    if (result.success) {
      navigate('/')
    } else {
      setError(result.message)
    }
  }

  return (
    <div className="min-h-screen bg-black flex flex-col lg:flex-row">
      <div className="flex-1 flex flex-col justify-center px-10 lg:px-20 py-16 border-b lg:border-b-0 lg:border-r border-base-border">
        <div className="flex items-center gap-2 mb-16">
          <span className="w-9 h-9 rounded-lg bg-accent flex items-center justify-center text-black font-bold">⚡</span>
          <span className="text-xl font-bold">Sky<span className="text-accent">Mart</span></span>
        </div>
        <p className="text-accent font-semibold tracking-wide text-sm mb-4">WELCOME BACK</p>
        <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
          Shop the future.<br /><span className="text-accent">Today.</span>
        </h1>
        <p className="text-gray-400 max-w-md mb-10">
          Thousands of products, lightning-fast delivery, and prices that make your wallet happy.
        </p>
        <div className="flex gap-4">
          {[['20K+', 'Products'], ['50K+', 'Users'], ['4.9★', 'Rating']].map(([value, label]) => (
            <div key={label} className="border border-base-border rounded-xl px-6 py-4 text-center">
              <p className="text-accent text-2xl font-bold">{value}</p>
              <p className="text-gray-500 text-sm">{label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-6 py-16">
        <form onSubmit={handleSubmit} className="w-full max-w-md bg-base-card border border-base-border rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-1">Sign in</h2>
          <p className="text-gray-500 mb-6">Enter your credentials to continue</p>

          {error && <p className="bg-red-500/10 text-red-400 text-sm rounded-lg px-4 py-2 mb-4">{error}</p>}

          <input
            type="email"
            name="email"
            required
            placeholder="Email address"
            value={form.email}
            onChange={handleChange}
            className="w-full bg-black border border-base-border rounded-full px-5 py-3 mb-4 outline-none focus:border-accent"
          />
          <div className="relative mb-6">
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              required
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className="w-full bg-black border border-base-border rounded-full px-5 py-3 outline-none focus:border-accent"
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500"
            >
              👁
            </button>
          </div>

          <button
            type="submit"
            className="w-full bg-accent text-black font-semibold py-3 rounded-full hover:bg-accent-dark transition-colors"
          >
            Sign in →
          </button>

          <p className="text-center text-gray-500 text-sm mt-6">
            Don't have an account?{' '}
            <Link to="/create-account" className="text-accent font-semibold">Create one</Link>
          </p>
        </form>
      </div>
    </div>
  )
}

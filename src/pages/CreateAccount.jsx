import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useToast } from '../context/ToastContext.jsx'

export default function CreateAccount() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [error, setError] = useState('')
  const { register } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }
    if (form.password !== form.confirm) {
      setError('Passwords do not match.')
      return
    }

    const result = register(form)
    if (result.success) {
      showToast('Account created — please sign in')
      navigate('/signin')
    } else {
      setError(result.message)
    }
  }

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center px-6 py-16">
      <div className="flex items-center gap-2 mb-10">
        <span className="w-9 h-9 rounded-lg bg-accent flex items-center justify-center text-black font-bold">⚡</span>
        <span className="text-xl font-bold">Sky<span className="text-accent">Mart</span></span>
      </div>

      <form onSubmit={handleSubmit} className="w-full max-w-md bg-base-card border border-base-border rounded-2xl p-8">
        <h2 className="text-3xl font-bold mb-1">Create account</h2>
        <p className="text-gray-500 mb-6">Join SkyMart and start shopping</p>

        {error && <p className="bg-red-500/10 text-red-400 text-sm rounded-lg px-4 py-2 mb-4">{error}</p>}

        <input
          type="text"
          name="name"
          required
          placeholder="Full name"
          value={form.name}
          onChange={handleChange}
          className="w-full bg-black border border-base-border rounded-full px-5 py-3 mb-4 outline-none focus:border-accent"
        />
        <input
          type="email"
          name="email"
          required
          placeholder="Email address"
          value={form.email}
          onChange={handleChange}
          className="w-full bg-black border border-base-border rounded-full px-5 py-3 mb-4 outline-none focus:border-accent"
        />
        <input
          type="password"
          name="password"
          required
          minLength={6}
          placeholder="Password (min 6 chars)"
          value={form.password}
          onChange={handleChange}
          className="w-full bg-black border border-base-border rounded-full px-5 py-3 mb-4 outline-none focus:border-accent"
        />
        <input
          type="password"
          name="confirm"
          required
          placeholder="Confirm password"
          value={form.confirm}
          onChange={handleChange}
          className="w-full bg-black border border-base-border rounded-full px-5 py-3 mb-6 outline-none focus:border-accent"
        />

        <button
          type="submit"
          className="w-full bg-accent text-black font-semibold py-3 rounded-full hover:bg-accent-dark transition-colors"
        >
          Create Account →
        </button>

        <p className="text-center text-gray-500 text-sm mt-6">
          Already have an account? <Link to="/signin" className="text-accent font-semibold">Sign in</Link>
        </p>
      </form>
    </div>
  )
}

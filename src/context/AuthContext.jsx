import { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext(null)

const USERS_KEY = 'skymart_users'
const SESSION_KEY = 'skymart_current_user'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const session = localStorage.getItem(SESSION_KEY)
    if (session) setUser(JSON.parse(session))
    setLoading(false)
  }, [])

  function getUsers() {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
  }

  function register({ name, email, password }) {
    const users = getUsers()
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { success: false, message: 'An account with this email already exists.' }
    }
    const newUser = { name, email, password }
    localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]))
    return { success: true }
  }

  function login({ email, password }) {
    const users = getUsers()
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password,
    )
    if (!found) {
      return { success: false, message: 'Invalid email or password.' }
    }
    const session = { name: found.name, email: found.email }
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
    setUser(session)
    return { success: true }
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}

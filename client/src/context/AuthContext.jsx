import React, { createContext, useState, useCallback } from 'react'
import { storage } from '../utils/helpers'

export const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(storage.getUser())
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const login = useCallback((userData, token) => {
    storage.setToken(token)
    storage.setUser(userData)
    setUser(userData)
    setError(null)
  }, [])

  const logout = useCallback(() => {
    storage.removeToken()
    storage.removeUser()
    setUser(null)
  }, [])

  const value = {
    user,
    loading,
    error,
    login,
    logout,
    isAuthenticated: storage.isAuthenticated()
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

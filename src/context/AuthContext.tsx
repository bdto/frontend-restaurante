import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import type { AuthUser, LoginRequest, RegisterRequest } from '../types'
import { authService } from '../services/authService'

interface AuthContextType {
  user: AuthUser | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (data: LoginRequest, lang?: string) => Promise<void>
  register: (data: RegisterRequest, lang?: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const STORAGE_KEY = 'fastfood_user'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        const parsed: AuthUser = JSON.parse(stored)
        if (parsed.token && parsed.username && parsed.role) {
          setUser(parsed)
        }
      } catch {
        localStorage.removeItem(STORAGE_KEY)
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (data: LoginRequest, lang: string = 'es') => {
    const response = await authService.login(data, lang)
    const authUser: AuthUser = {
      token: response.data.token,
      username: response.data.username,
      role: response.data.role,
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(authUser))
    setUser(authUser)
  }

  const register = async (data: RegisterRequest, lang: string = 'es') => {
    const response = await authService.register(data, lang)
    const authUser: AuthUser = {
      token: response.data.token,
      username: response.data.username,
      role: response.data.role,
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(authUser))
    setUser(authUser)
  }

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY)
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

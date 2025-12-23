"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export interface User {
  id: string
  email: string
  name: string
  role: "user" | "admin"
  avatar?: string
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  register: (email: string, password: string, name: string) => Promise<{ success: boolean; error?: string }>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Mock users for demo
const MOCK_USERS: (User & { password: string })[] = [
  { id: "1", email: "admin@nexashop.com", password: "admin123", name: "Admin User", role: "admin" },
  { id: "2", email: "user@example.com", password: "user123", name: "John Doe", role: "user" },
]

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const saved = localStorage.getItem("user")
    if (saved) {
      setUser(JSON.parse(saved))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    await new Promise((r) => setTimeout(r, 500)) // Simulate API delay
    const found = MOCK_USERS.find((u) => u.email === email && u.password === password)
    if (found) {
      const { password: _, ...userData } = found
      setUser(userData)
      localStorage.setItem("user", JSON.stringify(userData))
      return { success: true }
    }
    return { success: false, error: "Invalid email or password" }
  }

  const register = async (email: string, password: string, name: string) => {
    await new Promise((r) => setTimeout(r, 500))
    if (MOCK_USERS.some((u) => u.email === email)) {
      return { success: false, error: "Email already exists" }
    }
    const newUser: User = { id: Date.now().toString(), email, name, role: "user" }
    setUser(newUser)
    localStorage.setItem("user", JSON.stringify(newUser))
    return { success: true }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("user")
  }

  return <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error("useAuth must be used within AuthProvider")
  return context
}

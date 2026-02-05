"use client"

import React, { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export interface User {
  id: string
  name: string
  email: string
  role: "user" | "admin"
  createdAt: string
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  signIn: (name: string, email: string, password: string, role?: "user" | "admin") => Promise<boolean>
  signOut: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Generate a unique user ID
function generateUserId(): string {
  const timestamp = Date.now().toString(36)
  const randomPart = Math.random().toString(36).substring(2, 8)
  return `USR-${timestamp}-${randomPart}`.toUpperCase()
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Load user from session storage on mount
  useEffect(() => {
    const storedUser = sessionStorage.getItem("flowdesk_user")
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser)
        setUser(parsedUser)
      } catch {
        sessionStorage.removeItem("flowdesk_user")
      }
    }
    setIsLoading(false)
  }, [])

  // Sign in function - in production, this would validate against a real backend
  const signIn = async (name: string, email: string, password: string, role: "user" | "admin" = "user"): Promise<boolean> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500))

    // For demo: any non-empty password works
    // In production, this would call your authentication API
    if (password.length < 1) {
      return false
    }

    const newUser: User = {
      id: generateUserId(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      role,
      createdAt: new Date().toISOString()
    }

    setUser(newUser)
    sessionStorage.setItem("flowdesk_user", JSON.stringify(newUser))
    return true
  }

  // Sign out function
  const signOut = () => {
    setUser(null)
    sessionStorage.removeItem("flowdesk_user")
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        signIn,
        signOut,
        isAuthenticated: !!user
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

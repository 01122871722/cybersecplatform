"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { useRouter } from "next/navigation"

export interface User {
  id: string
  name: string
  email: string
  role: "admin" | "security-team" | "user"
  company?: string
  department?: string
  permissions: string[]
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Mock users database
const mockUsers: Record<string, { password: string; user: User }> = {
  "admin@cyberguard.com": {
    password: "admin123",
    user: {
      id: "1",
      name: "Admin User",
      email: "admin@cyberguard.com",
      role: "admin",
      company: "CyberGuard Pro",
      department: "Administration",
      permissions: ["read", "write", "admin", "reports", "users"],
    },
  },
  "security@cyberguard.com": {
    password: "security123",
    user: {
      id: "2",
      name: "Security Team Lead",
      email: "security@cyberguard.com",
      role: "security-team",
      company: "CyberGuard Pro",
      department: "Security Operations",
      permissions: ["read", "write", "reports"],
    },
  },
  "client@company.com": {
    password: "client123",
    user: {
      id: "3",
      name: "Client User",
      email: "client@company.com",
      role: "user",
      company: "Client Company",
      department: "IT Department",
      permissions: ["read"],
    },
  },
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Check for stored session on mount
    const storedUser = localStorage.getItem("cyberguard_user")
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (error) {
        console.log("[v0] Error parsing stored user, clearing session")
        localStorage.removeItem("cyberguard_user")
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    console.log("[v0] Login attempt for:", email)

    const userRecord = mockUsers[email]

    if (userRecord && userRecord.password === password) {
      console.log("[v0] Login successful, redirecting to:", userRecord.user.role)
      setUser(userRecord.user)
      localStorage.setItem("cyberguard_user", JSON.stringify(userRecord.user))

      // Redirect based on role
      try {
        switch (userRecord.user.role) {
          case "admin":
            router.push("/dashboard")
            break
          case "security-team":
            router.push("/security-dashboard")
            break
          case "user":
            router.push("/client-dashboard")
            break
          default:
            router.push("/dashboard")
        }
      } catch (error) {
        console.log("[v0] Router error:", error)
      }

      return true
    }

    console.log("[v0] Login failed for:", email)
    return false
  }

  const logout = () => {
    console.log("[v0] Logging out user")
    setUser(null)
    localStorage.removeItem("cyberguard_user")
    router.push("/login")
  }

  return <AuthContext.Provider value={{ user, login, logout, isLoading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

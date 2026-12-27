import React, { createContext, useContext, useEffect, useState } from 'react'
import pb from '@/lib/pocketbase/client'
import type { UserProfile } from '@/types'

interface AuthContextType {
  user: UserProfile | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (name: string, email: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(() => {
    if (pb.authStore.isValid && pb.authStore.record) {
      return {
        id: pb.authStore.record.id,
        email: pb.authStore.record.email || '',
        name: pb.authStore.record.name || '',
        avatar: pb.authStore.record.avatar || '',
      }
    }
    return null
  })
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    // Listen to pb auth store changes
    const unsubscribe = pb.authStore.onChange((token, model) => {
      if (model && pb.authStore.isValid) {
        setUser({
          id: model.id,
          email: model.email || '',
          name: model.name || '',
          avatar: model.avatar || '',
        })
      } else {
        setUser(null)
      }
    })

    return () => {
      unsubscribe()
    }
  }, [])

  const login = async (email: string, password: string) => {
    setIsLoading(true)
    try {
      const authData = await pb.collection('users').authWithPassword(email.trim(), password)
      setUser({
        id: authData.record.id,
        email: authData.record.email || '',
        name: authData.record.name || '',
        avatar: authData.record.avatar || '',
      })
    } finally {
      setIsLoading(false)
    }
  }

  const register = async (name: string, email: string, password: string) => {
    setIsLoading(true)
    try {
      // 1. Create user account
      await pb.collection('users').create({
        name: name.trim(),
        email: email.trim(),
        password: password,
        passwordConfirm: password,
      })

      // 2. Automatically log in after registration
      const authData = await pb.collection('users').authWithPassword(email.trim(), password)
      setUser({
        id: authData.record.id,
        email: authData.record.email || '',
        name: authData.record.name || '',
        avatar: authData.record.avatar || '',
      })
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    pb.authStore.clear()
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

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider')
  }
  return context
}

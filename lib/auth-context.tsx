'use client'

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import { type User, type Gender, demoUsers } from './mock-data'

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<boolean>
  signup: (userData: Partial<User> & { password: string }) => Promise<boolean>
  logout: () => void
  updateProfile: (updates: Partial<User>) => void
  updateAvatar: (avatarUrl: string) => void
}

const AuthContext = createContext<AuthContextType | null>(null)

// Avatar URL generators
const getMaleAvatar = (seed: string) => 
  `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}&backgroundColor=b6e3f4&accessories=prescription02&accessoriesProbability=30&clothesColor=3c4f5c,65c9ff,5199e4&clothing=blazerAndSweater,collarAndSweater,hoodie&eyebrows=default,defaultNatural,flatNatural&eyes=default,happy&facialHair=beardMedium,beardLight&facialHairProbability=30&hairColor=2c1b18,4a312c&mouth=default,smile&skinColor=d08b5b,ae5d29,edb98a,ffdbb4`

const getFemaleAvatar = (seed: string) => 
  `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}&backgroundColor=ffdfbf,ffd5dc&accessories=prescription01&accessoriesProbability=20&clothesColor=ff488e,ffafb9,a7ffc4&clothing=collarAndSweater,graphicShirt,overall&eyebrows=default,defaultNatural&eyes=default,happy,wink&facialHairProbability=0&hairColor=2c1b18,4a312c,724133,a55728&mouth=default,smile&skinColor=d08b5b,ae5d29,edb98a,ffdbb4&top=bigHair,bob,bun,curly,curvy,dreads,frida,fro,longButNotTooLong,miaWallace,shavedSides,straight01,straight02,straightAndStrand`

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  const login = useCallback(async (email: string, _password: string): Promise<boolean> => {
    // Mock login - find user by email
    const foundUser = demoUsers.find(u => u.email.toLowerCase() === email.toLowerCase())
    if (foundUser) {
      setUser(foundUser)
      return true
    }
    // For demo, allow any email to login as first user (Azadul)
    if (email.includes('@')) {
      setUser(demoUsers[0])
      return true
    }
    return false
  }, [])

  const signup = useCallback(async (userData: Partial<User> & { password: string }): Promise<boolean> => {
    // Determine gender from name or default to male
    const gender: Gender = userData.gender || 'male'
    const avatarFn = gender === 'female' ? getFemaleAvatar : getMaleAvatar
    
    // Mock signup - create new user
    const newUser: User = {
      id: `user-${Date.now()}`,
      name: userData.name || 'New User',
      email: userData.email || '',
      university: userData.university || '',
      bio: userData.bio || '',
      avatar: userData.avatar || avatarFn(userData.name || 'user'),
      gender: gender,
      skillsOffered: userData.skillsOffered || [],
      skillsWanted: userData.skillsWanted || [],
      customSkills: userData.customSkills || [],
      level: 'Beginner',
      rating: 0,
      totalReviews: 0,
      completedExchanges: 0,
    }
    setUser(newUser)
    return true
  }, [])

  const logout = useCallback(() => {
    setUser(null)
  }, [])

  const updateProfile = useCallback((updates: Partial<User>) => {
    setUser(prev => prev ? { ...prev, ...updates } : null)
  }, [])

  const updateAvatar = useCallback((avatarUrl: string) => {
    setUser(prev => prev ? { ...prev, avatar: avatarUrl } : null)
  }, [])

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated: !!user, 
      login, 
      signup, 
      logout, 
      updateProfile,
      updateAvatar 
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

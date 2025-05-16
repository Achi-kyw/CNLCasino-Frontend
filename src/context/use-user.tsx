import { createContext, useContext } from "react"

export interface User {
  id: string
  username: string
  avatarUrl?: string
  isLoggedIn: boolean
}

interface UserContextType {
  user: User | null
  login: (username: string, avatarUrl?: string) => void
  logout: () => void
}

export const UserContext = createContext<UserContextType | undefined>(undefined)

export function useUser() {
  const context = useContext(UserContext)
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider")
  }
  return context
}
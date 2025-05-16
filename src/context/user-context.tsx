"use client"

import { useState, type ReactNode } from "react"
import { type User, UserContext } from "./use-user";

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    // 在實際應用中，這裡可以從 localStorage 或其他存儲中獲取用戶信息
    return {
      id: "user-" + Math.random().toString(36).substring(2, 9),
      username: "遊戲玩家",
      isLoggedIn: true,
    }
  })

  const login = (username: string, avatarUrl?: string) => {
    setUser({
      id: "user-" + Math.random().toString(36).substring(2, 9),
      username,
      avatarUrl,
      isLoggedIn: true,
    })
  }

  const logout = () => {
    setUser(null)
  }

  return <UserContext.Provider value={{ user, login, logout }}>{children}</UserContext.Provider>
}

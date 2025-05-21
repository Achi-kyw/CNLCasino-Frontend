"use client";

import { useEffect, useState, type ReactNode } from "react";
import { type User, UserContext } from "./use-user";
import { fetchUserInfo } from "@/lib/api";

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    // 在實際應用中，這裡可以從 localStorage 或其他存儲中獲取用戶信息
    return {
      email: "test@gmail.com",
      username: "CNL 2025 Team7",
    };
  });

  useEffect(() => {
    fetchUserInfo().then((userInfo) => {
      if (userInfo) {
        login(userInfo);
      }
    });
  }, []);

  const login = (userInfo: User) => {
    setUser(userInfo);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  );
}

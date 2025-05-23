"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { type User, UserContext } from "./use-user";
import { fetchUserInfo, socket } from "@/lib/api";

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();
  const location = useLocation();



  useEffect(() => {
    // 避免在 /login 頁面重複導航
    if (location.pathname === "/login") {
      return;
    }

    fetchUserInfo()
      .then((userInfo) => {
        if (userInfo) {
          console.log("userInfo:", userInfo)
          login(userInfo);
          socket.connect();
        } else {
          navigate("/login");
        }
      })
      .catch((error) => {
        console.error("Failed to fetch user info:", error);
        navigate("/login");
      });
  }, [navigate, location.pathname]);

  const login = (userInfo: User) => {
    setUser(userInfo);
  };

  const logout = () => {
    setUser(null);
    navigate("/login"); // 登出時也導航到 /login
  };

  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  );
}
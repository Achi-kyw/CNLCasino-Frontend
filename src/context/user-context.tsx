"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { type User, UserContext } from "./use-user";
import { fetchUserInfo, socket, type GameState } from "@/lib/api";

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();
  const location = useLocation();

  const [gameState, setGameState] = useState<GameState | null>(null);

  useEffect(() => {
    // 監聽 texas_holdem_update 事件
    socket.on("texas_holdem_update", (data: GameState) => {
      console.log("收到遊戲狀態更新:", data);
      if (data.player_id === user?.email) setGameState(data);
    });

    // 清理
    return () => {
      socket.off("texas_holdem_update");
    };
  }, [user?.email]);

  useEffect(() => {
    // 避免在 /login 頁面重複導航
    if (location.pathname === "/login") {
      return;
    }

    fetchUserInfo()
      .then((userInfo) => {
        if (userInfo) {
          console.log("userInfo:", userInfo);
          login(userInfo);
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
    socket.connect();
  };

  const logout = () => {
    setUser(null);
    socket.disconnect();
    navigate("/login"); // 登出時也導航到 /login
  };

  return (
    <UserContext.Provider value={{ user, login, logout, gameState }}>
      {children}
    </UserContext.Provider>
  );
}

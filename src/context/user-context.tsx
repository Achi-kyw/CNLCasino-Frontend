"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useNavigate, useLocation, useMatch } from "react-router-dom";
import { type User, UserContext } from "./use-user";
import { fetchUserInfo, logoutUser, socket, type GameState } from "@/lib/api";

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const atGameTable = useMatch("/gameTable/:roomId");

  const [gameState, setGameState] = useState<GameState | null>(null);

  useEffect(() => {
    // 事件監聽（可選）
    socket.on("connect", () => {
      console.log("連線成功");
    });

    socket.on("connect_error", (err) => {
      console.log("連線失敗", err);
      socket.connect();
    });

    socket.on("reconnect_attempt", (attempt) => {
      console.log("正在嘗試第", attempt, "次重連");
    });

    socket.on("reconnect_failed", () => {
      console.log("重連失敗");
    });

    socket.on("disconnect", (reason) => {
      console.log("Disconnected:", reason);
    });

    // 監聽 texas_holdem_update 事件
    socket.on("texas_holdem_update", (data: GameState) => {
      console.log("收到遊戲狀態更新:", data);
      if (data.player_id === user?.email) setGameState(data);
      // else if (!atGameTable && data.is_game_in_progress) {
      //   setGameState(data);
      //   navigate(`/gameTable/${data.room_id}`);
      // }
    });

    socket.on(
      "rejoined_room_success_socket_event",
      (data: { room_id: string; game_type: string; message: string }) => {
        console.log("斷線重連:", data);
        if (!atGameTable && gameState?.is_game_in_progress) {
          navigate(`/gameTable/${data.room_id}`);
        }
      }
    );

    // 清理
    return () => {
      socket.off("connect");
      socket.off("connect_error");
      socket.off("reconnect_attempt");
      socket.off("reconnect_failed");
      socket.off("disconnect");
      socket.off("texas_holdem_update");
      socket.off("rejoined_room_success_socket_event");
    };
  }, [atGameTable, gameState?.is_game_in_progress, navigate, user?.email]);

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
    logoutUser();
    navigate("/login"); // 登出時也導航到 /login
  };

  return (
    <UserContext.Provider value={{ user, login, logout, gameState }}>
      {children}
    </UserContext.Provider>
  );
}

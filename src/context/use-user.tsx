import type { GameState } from "@/lib/api";
import { createContext, useContext } from "react";

export interface User {
  name: string;
  email: string;
  avatarUrl?: string;
}

interface UserContextType {
  user: User | null;
  login: (userInfo: User) => void;
  logout: () => void;
  gameState: GameState | null;
}

export const UserContext = createContext<UserContextType | undefined>(
  undefined
);

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
}

import React, { createContext, useState, useContext, useEffect } from "react";
import axios from "axios";
import { User, AuthContextType } from "../types";

const defaultAuthContext: AuthContextType = {
  user: null,
  isAuthenticated: false,
  isLoading: true,
  login: async () => {},
  loginWithGoogle: async () => {},
  register: async () => {},
  logout: () => {},
};

const AuthContext = createContext<AuthContextType>(defaultAuthContext);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // ✅ On app load, check if logged in via /me
  useEffect(() => {
    const fetchUser = async () => {
      setIsLoading(true);
      try {
        const res = await axios.get("http://localhost:4000/me", {
          withCredentials: true,
        });
        setUser({
          id: res.data.email, // or generate a UID
          username: res.data.name,
          email: res.data.email,
          avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(
            res.data.name
          )}`,
          chips: 1000, // or fetch from DB later
          wins: 0,
          losses: 0,
        });
      } catch {
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUser();
  }, []);

  const login = async (email: string, password: string) => {
    throw new Error("Email/password login is not implemented.");
  };

  const loginWithGoogle = async () => {
    // Instead of token-based login, redirect the user to Flask login
    window.location.href = "http://localhost:4000/login";
  };

  const register = async () => {
    throw new Error("Register not supported via frontend. Use Google login.");
  };

  const logout = async () => {
    await axios.get("http://localhost:4000/logout", { withCredentials: true });
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        loginWithGoogle,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

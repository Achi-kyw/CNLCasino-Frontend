"use client";

import { ArrowLeft, GamepadIcon } from "lucide-react";
import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import UserAvatar from "./user-avatar";
import { useUser } from "@/context/use-user";

interface LayoutProps {
  children: ReactNode;
  showBackButton?: boolean;
}

export default function Layout({
  children,
  showBackButton = false,
}: LayoutProps) {
  const { user /*, login*/, logout } = useUser();

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
      <header className="container mx-auto py-6 px-6" style={{paddingLeft: 10}}>
        <div className="flex justify-between items-center">
          {showBackButton ? (
            <Link
              to="/"
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>返回首頁</span>
            </Link>
          ) : (
            <div className="flex items-center gap-2">
              <GamepadIcon className="h-8 w-8 text-green-400" />
              <h1 className="text-2xl font-bold">線上遊戲中心</h1>
            </div>
          )}
        </div>
      </header>

      {user && (
        <div className="fixed top-4 right-4 z-50">
          <UserAvatar
            username={user.username}
            email={user.email}
            avatarUrl={user.avatarUrl}
            onLogout={logout}
          />
        </div>
      )}

      <main className="container mx-auto flex-1 flex flex-col items-center justify-center p-4">
        {children}
      </main>

      <footer className="container mx-auto py-4 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} 線上遊戲中心 - 所有權利保留
      </footer>
    </div>
  );
}

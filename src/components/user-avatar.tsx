"use client"

import { useState, useRef, useEffect } from "react"
import { LogOut, User, Settings, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface UserAvatarProps {
  username?: string
  avatarUrl?: string
  onLogout?: () => void
}

export default function UserAvatar({
  username = "玩家",
  avatarUrl = "",
  onLogout = () => console.log("登出"),
}: UserAvatarProps) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // 點擊頭像外部時關閉下拉選單
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  return (
    <div className="relative" ref={dropdownRef}>
      {/* 頭像按鈕 */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 rounded-full pr-3 pl-1 py-1 transition-colors"
      >
        <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center overflow-hidden">
          {avatarUrl ? (
            <img src={avatarUrl || "/placeholder.svg"} alt={username} className="w-full h-full object-cover" />
          ) : (
            <User className="w-5 h-5 text-white" />
          )}
        </div>
        <span className="text-sm font-medium hidden sm:block">{username}</span>
        <ChevronDown className={cn("w-4 h-4 transition-transform", isOpen ? "rotate-180" : "")} />
      </button>

      {/* 下拉選單 */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 bg-gray-800 border border-gray-700 rounded-lg shadow-lg py-2 z-50">
          <div className="px-4 py-3 border-b border-gray-700">
            <p className="text-sm font-medium text-white">{username}</p>
            <p className="text-xs text-gray-400 mt-1">
              遊戲ID: {Math.random().toString(36).substring(2, 10).toUpperCase()}
            </p>
          </div>

          <div className="px-2 py-2">
            <button className="flex items-center gap-2 w-full px-3 py-2 text-sm text-gray-300 hover:bg-gray-700 rounded-md transition-colors">
              <User className="w-4 h-4" />
              個人資料
            </button>
            <button className="flex items-center gap-2 w-full px-3 py-2 text-sm text-gray-300 hover:bg-gray-700 rounded-md transition-colors">
              <Settings className="w-4 h-4" />
              設定
            </button>
            <hr className="my-2 border-gray-700" />
            <button
              onClick={onLogout}
              className="flex items-center gap-2 w-full px-3 py-2 text-sm text-red-400 hover:bg-gray-700 rounded-md transition-colors"
            >
              <LogOut className="w-4 h-4" />
              登出
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

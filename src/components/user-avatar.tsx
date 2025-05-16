"use client";

import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { LogOut, User, Settings, ChevronDown } from "lucide-react";

interface UserAvatarProps {
  username: string;
  email: string;
  avatarUrl?: string;
  onLogout: () => void;
}

export default function UserAvatar({
  username,
  email,
  avatarUrl = "",
  onLogout,
}: UserAvatarProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 rounded-full pr-3 pl-1 py-1 transition-colors">
          <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center overflow-hidden">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={username}
                className="w-full h-full object-cover"
              />
            ) : (
              <User className="w-5 h-5 text-white" />
            )}
          </div>
          <span className="text-sm font-medium hidden sm:block">
            {username}
          </span>
          <ChevronDown className="w-4 h-4 transition-transform" />
        </button>
      </PopoverTrigger>

      <PopoverContent
        align="end"
        className="w-64 bg-gray-800 border border-gray-700 rounded-lg shadow-lg p-0"
      >
        <div className="px-4 py-3 border-b border-gray-700">
          <p className="text-sm font-medium text-white">{username}</p>
          <p className="text-xs text-gray-400 mt-1">
            Email: {email}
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
      </PopoverContent>
    </Popover>
  );
}

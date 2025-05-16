"use client"

import { cn } from "@/lib/utils"

interface RoomCodeProps {
  code: string
  className?: string
}

export function RoomCode({ code, className }: RoomCodeProps) {
  return (
    <div className={cn("flex justify-center items-center gap-2 my-2", className)}>
      {code.split("").map((char, index) => (
        <div
          key={index}
          className="w-10 h-12 flex items-center justify-center bg-gray-700 rounded-md border border-purple-500 text-xl font-mono font-bold"
        >
          {char}
        </div>
      ))}
    </div>
  )
}

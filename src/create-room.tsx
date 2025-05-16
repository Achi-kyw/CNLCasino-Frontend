"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Copy, Share2 } from "lucide-react";
import { RoomCode } from "@/components/room-code";
import Layout from "@/components/layout";
import { toast } from "sonner";

export default function CreateRoom() {
  const [roomCode, setRoomCode] = useState("");
  const [isCreating, setIsCreating] = useState(false);

  const generateRoomCode = () => {
    setIsCreating(true);

    // 模擬創建房間的延遲
    setTimeout(() => {
      // 生成6位隨機字母數字組合的房間代碼
      const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
      let result = "";
      for (let i = 0; i < 6; i++) {
        result += characters.charAt(
          Math.floor(Math.random() * characters.length)
        );
      }
      setRoomCode(result);
      setIsCreating(false);
    }, 1000);
  };

  const copyRoomCode = () => {
    navigator.clipboard.writeText(roomCode);
    toast.success("已複製房間代碼");
  };

  return (
    <Layout showBackButton>
      <div className="max-w-md w-full">
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-purple-400">
              創建私人房間
            </CardTitle>
            <CardDescription className="text-gray-400">
              創建一個私人遊戲房間並邀請朋友加入
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {!roomCode ? (
              <Button
                className="w-full bg-purple-600 hover:bg-purple-700 text-white h-14 text-lg"
                size="lg"
                onClick={generateRoomCode}
                disabled={isCreating}
              >
                {isCreating ? "創建中..." : "創建私人房間"}
              </Button>
            ) : (
              <div className="space-y-4">
                <div className="text-center">
                  <p className="text-gray-400 mb-2">
                    您的房間已創建！分享此代碼給朋友：
                  </p>
                  <RoomCode code={roomCode} />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Button
                    variant="outline"
                    className="border-purple-600 text-purple-400 hover:bg-purple-900/20"
                    onClick={copyRoomCode}
                  >
                    <Copy className="mr-2 h-4 w-4" />
                    複製代碼
                  </Button>
                  <Button className="bg-green-600 hover:bg-green-700">
                    <Share2 className="mr-2 h-4 w-4" />
                    分享邀請
                  </Button>
                </div>

                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  進入房間
                </Button>
              </div>
            )}
          </CardContent>
          <CardFooter className="text-center text-sm text-gray-500">
            房間代碼在24小時內有效
          </CardFooter>
        </Card>
      </div>
    </Layout>
  );
}

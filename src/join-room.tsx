"use client";

import type React from "react";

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
import { ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import Layout from "@/components/layout";
import { toast } from "sonner";

export default function JoinRoom() {
  const [roomCode, setRoomCode] = useState("");
  const [isJoining, setIsJoining] = useState(false);

  const handleJoinRoom = (e: React.FormEvent) => {
    e.preventDefault();

    if (!roomCode.trim()) {
      toast.error("請輸入房間代碼", {
        description: "您需要輸入有效的房間代碼才能加入",
      });
      return;
    }

    setIsJoining(true);

    // 模擬加入房間的延遲
    setTimeout(() => {
      // 這裡只是模擬，實際應用中需要驗證房間代碼是否存在
      if (roomCode.length !== 6) {
        toast.error("無效的房間代碼",{
          description: "請確認您輸入的房間代碼是否正確",
        });
        setIsJoining(false);
        return;
      }

      toast.success("成功加入房間",{
        description: `您已成功加入房間 ${roomCode}`,
      });

      // 在實際應用中，這裡應該導航到遊戲房間
      setIsJoining(false);
    }, 1000);
  };

  return (
    <Layout showBackButton>
      <div className="max-w-md w-full">
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-purple-400">
              加入私人房間
            </CardTitle>
            <CardDescription className="text-gray-400">
              輸入房間代碼加入朋友的遊戲
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleJoinRoom} className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="roomCode" className="text-sm text-gray-400">
                  房間代碼
                </label>
                <Input
                  id="roomCode"
                  placeholder="輸入6位房間代碼"
                  className="bg-gray-700 border-gray-600 text-white placeholder:text-gray-500"
                  value={roomCode}
                  onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                  maxLength={6}
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-purple-600 hover:bg-purple-700 text-white h-12"
                disabled={isJoining}
              >
                {isJoining ? "加入中@." : "加入房間"}
                {!isJoining && <ArrowRight className="ml-2 h-4 w-4" />}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="text-center text-sm text-gray-500">
            您需要有效的房間代碼才能加入私人房間
          </CardFooter>
        </Card>
      </div>
    </Layout>
  );
}

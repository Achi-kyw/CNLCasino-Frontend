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
import { Copy } from "lucide-react";
import { RoomCode } from "@/components/room-code";
import Layout from "@/components/layout";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { createRoom, fetchUserInfo, joinRoom } from "@/lib/api";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

// 定義表單 schema
const formSchema = z
  .object({
    buyIn: z
      .number({ invalid_type_error: "買入金額必須是數字" })
      .int({ message: "買入金額必須是整數" })
      .positive({ message: "買入金額必須是正數" }),
    smallBlind: z
      .number({ invalid_type_error: "小盲注必須是數字" })
      .int({ message: "小盲注必須是整數" })
      .positive({ message: "小盲注必須是正數" }),
    bigBlind: z
      .number({ invalid_type_error: "大盲注必須是數字" })
      .int({ message: "大盲注必須是整數" })
      .positive({ message: "大盲注必須是正數" }),
    timeout_seconds: z
    .number({ invalid_type_error: "超時秒數必須是數字" })
    .int({ message: "超時秒數必須是整數" })
    .positive({ message: "超時秒數必須是正數" })
  })
  .refine((data) => data.smallBlind < data.bigBlind, {
    message: "大盲注必須大於小盲注",
    path: ["bigBlind"],
  })
  .refine((data) => data.buyIn >= data.bigBlind * 10, {
    message: "買入金額必須至少為大盲注的10倍",
    path: ["buyIn"],
  });

export default function CreateRoom() {
  const [roomCode, setRoomCode] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const navigate = useNavigate();

  // 初始化表單
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      buyIn: 1000,
      smallBlind: 10,
      bigBlind: 20,
      timeout_seconds: 30,
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsCreating(true);
    try {
      const options = {
        buy_in: values.buyIn,
        small_blind: values.smallBlind,
        big_blind: values.bigBlind,
        timeout_seconds: values.timeout_seconds,
      };
      console.log("Creating room with options:", options);
      fetchUserInfo()
        .then((userInfo) => {
          if (userInfo) {
            console.log("userInfo:", userInfo);
          } else {
            // navigate("/login");
            console.log("userInfo failed:", userInfo);
          }
        })
        .catch((error) => {
          console.error("Failed to fetch user info:", error);
          // navigate("/login");
        });

      const response = await createRoom({
        game_type: "texas_holdem",
        options,
      });

      if (!response.success || !response.room_id) {
        throw new Error(response.message || "創建房間失敗");
      }

      setRoomCode(response.room_id);
      toast.success("房間創建成功");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "創建房間失敗");
    } finally {
      setIsCreating(false);
    }
  };

  const copyRoomCode = () => {
    navigator.clipboard.writeText(roomCode);
    toast.success("已複製房間代碼");
  };

  const enterRoom = () => {
    if (roomCode) {
      joinRoom({
        roomId: roomCode,
      })
        .then((response) => {
          if (!response.success) {
            throw new Error(response.message || "加入房間失敗");
          }
          toast.success("成功加入房間");
          navigate(`/gamePrepare/${roomCode}`);
        })
        .catch((error) => {
          console.log(error);
          toast.error("加入房間失敗, 請確認房間代碼是否正確");
        });
    }
  };

  return (
    <Layout showBackButton>
      <div className="max-w-md w-full">
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-purple-400">
              創建德州撲克房間
            </CardTitle>
            <CardDescription className="text-gray-400">
              設定房間參數並邀請朋友加入德州撲克遊戲
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {!roomCode ? (
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-4"
                >
                  <FormField
                    control={form.control}
                    name="buyIn"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-300">
                          買入金額（Buy-in）
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            className="text-white bg-gray-900 border-gray-700 placeholder:text-gray-500"
                            placeholder="輸入買入金額（例如 1000）"
                            {...field}
                            onChange={(e) =>
                              field.onChange(parseInt(e.target.value))
                            }
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="smallBlind"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-300">
                          小盲注（Small Blind）
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            className="text-white bg-gray-900 border-gray-700 placeholder:text-gray-500"
                            placeholder="輸入小盲注（例如 10）"
                            {...field}
                            onChange={(e) =>
                              field.onChange(parseInt(e.target.value))
                            }
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="bigBlind"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-300">
                          大盲注（Big Blind）
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            className="text-white bg-gray-900 border-gray-700 placeholder:text-gray-500"
                            placeholder="輸入大盲注（例如 20）"
                            {...field}
                            onChange={(e) =>
                              field.onChange(parseInt(e.target.value))
                            }
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="timeout_seconds"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-300">
                          超時時間（Time Out Seconds）
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            className="text-white bg-gray-900 border-gray-700 placeholder:text-gray-500"
                            placeholder="輸入超時時間（例如 30）"
                            {...field}
                            onChange={(e) =>
                              field.onChange(parseInt(e.target.value))
                            }
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button
                    type="submit"
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white h-14 text-lg"
                    size="lg"
                    disabled={isCreating}
                  >
                    {isCreating ? "創建中..." : "創建德州撲克房間"}
                  </Button>
                </form>
              </Form>
            ) : (
              <div className="space-y-4">
                <div className="text-center">
                  <p className="text-gray-400 mb-2">
                    您的房間已創建！分享此代碼給朋友：
                  </p>
                  <RoomCode code={roomCode} />
                </div>
                <Button
                  variant="outline"
                  className="w-full border-purple-600 text-purple-400 hover:bg-purple-900/20"
                  onClick={copyRoomCode}
                >
                  <Copy className="mr-2 h-4 w-4" />
                  複製代碼
                </Button>
                <Button
                  className="w-full bg-blue-600 hover:bg-blue-700"
                  onClick={enterRoom}
                >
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

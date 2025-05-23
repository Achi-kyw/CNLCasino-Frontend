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
import { ArrowRight } from "lucide-react";
import Layout from "@/components/layout";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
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
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { REGEXP_ONLY_DIGITS_AND_CHARS } from "input-otp";
import { joinRoom } from "./lib/api";

// 定義表單 schema
const formSchema = z.object({
  roomCode: z
    .string()
    .length(8, { message: "房間代碼必須是 8 位" })
    .regex(/^[A-Z0-9a-z]+$/, { message: "房間代碼僅限字母和數字" }),
});

export default function JoinRoom() {
  const navigate = useNavigate();
  const [isJoining, setIsJoining] = useState(false);

  // 初始化表單
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      roomCode: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    console.log(values.roomCode);

    setIsJoining(true);

    joinRoom({
      roomId: values.roomCode,
    })
      .then((response) => {
        if (!response.success) {
          throw new Error(response.message || "加入房間失敗");
        }
        toast.success("成功加入房間");
        navigate(`/gamePrepare/${values.roomCode}`);
      })
      .catch((error) => {
        console.log(error);
        toast.error("加入房間失敗, 請確認房間代碼是否正確");
      })
      .finally(() => {
        setIsJoining(false);
      });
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
              輸入房間代碼加入朋友的德州撲克遊戲
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-4"
              >
                <FormField
                  control={form.control}
                  name="roomCode"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-200 flex justify-center">
                        房間代碼
                      </FormLabel>
                      <FormControl>
                        <InputOTP
                          maxLength={8}
                          pattern={REGEXP_ONLY_DIGITS_AND_CHARS}
                          value={field.value}
                          onChange={field.onChange}
                        >
                          <InputOTPGroup>
                            {[...Array(8)].map((_, i) => (
                              <InputOTPSlot
                                key={i}
                                index={i}
                                className="w-12 h-14 text-xl font-semibold text-white"
                              />
                            ))}
                          </InputOTPGroup>
                        </InputOTP>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white h-12"
                  disabled={isJoining}
                >
                  {isJoining ? "加入中..." : "加入房間"}
                  {!isJoining && <ArrowRight className="ml-2 h-4 w-4" />}
                </Button>
              </form>
            </Form>
          </CardContent>
          <CardFooter className="text-center text-sm text-gray-500">
            您需要有效的房間代碼才能加入私人房間
          </CardFooter>
        </Card>
      </div>
    </Layout>
  );
}

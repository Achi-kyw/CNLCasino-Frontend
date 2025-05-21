import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Layout from "@/components/layout";
import { User } from "lucide-react";
import { API_BASE_URL } from "@/lib/api";

export default function Login() {
  // 處理跳轉到後端 /login
  const handleGoogleLogin = () => {
    window.location.href = `${API_BASE_URL}/login`;
  };

  return (
    <Layout>
      <div className="max-w-md w-full">
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-purple-400">登入帳號</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button
              className="w-full bg-purple-600 hover:bg-purple-700 text-white h-12"
              onClick={handleGoogleLogin}
            >
              <User className="mr-2 h-5 w-5" />
              使用 Google 帳號登入
            </Button>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}

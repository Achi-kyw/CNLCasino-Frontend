import { Button } from "@/components/ui/button";
import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import Layout from "@/components/layout";
import { User } from "lucide-react";

export default function Login() {
  const [username, setUsername] = useState("");
  return (
    <Layout>
      <div className="max-w-md w-full">
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-purple-400">登入帳號</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              className="text-white bg-gray-900 border-gray-700 placeholder:text-gray-500"
              placeholder="輸入遊戲暱稱"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <Link to="/home" className="block w-full">
              <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white h-12">
                <User className="mr-2 h-5 w-5" />
                使用 google 帳號登入
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}

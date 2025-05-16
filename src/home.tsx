import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Users } from "lucide-react"
import { Link } from "react-router-dom"
import Layout from "@/components/layout"

export default function Home() {
  return (
    <Layout>
      <div className="max-w-md w-full">
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-purple-400">歡迎來到遊戲中心</CardTitle>
            <CardDescription className="text-gray-400">創建或加入私人遊戲房間</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Link to="/create" className="block w-full">
              <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white h-16 text-lg" size="lg">
                <Plus className="mr-2 h-5 w-5" />
                創建房間
              </Button>
            </Link>
            <Link to="/join" className="block w-full">
              <Button
                variant="outline"
                className="w-full border-purple-600 text-purple-400 hover:bg-purple-900/20 h-16 text-lg"
                size="lg"
              >
                <Users className="mr-2 h-5 w-5" />
                加入房間
              </Button>
            </Link>
          </CardContent>
          <CardFooter className="text-center text-sm text-gray-500">
            所有房間均為私人房間，需要房間代碼才能加入
          </CardFooter>
        </Card>
      </div>
    </Layout>
  )
}

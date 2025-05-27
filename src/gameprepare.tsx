// src/pages/GamePreparationPage.tsx
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout";
import { useParams, useNavigate } from "react-router-dom";
import { useUser } from "./context/use-user";
import { useEffect, useState } from "react";
import { type PublicPlayerData, StartGame } from "./lib/api";
import { toast } from "sonner";
import { RoomCode } from "./components/room-code";
import { Copy } from "lucide-react";

export default function GamePreparationPage() {
  const room_id = useParams().roomId;
  const { user, gameState } = useUser();
  const navigate = useNavigate();
  const [players, setPlayer] = useState<PublicPlayerData[]>([]);

  useEffect(() => {
    if (gameState) {
      if (gameState.room_id !== room_id) {
        console.error(
          "gameState.room_id !== room_id",
          gameState.room_id,
          room_id
        );
      }
      setPlayer(gameState?.players);

      if (gameState.is_game_in_progress) {
        navigate(`/gameTable/${room_id}`);
      }
    }
  }, [gameState, navigate, room_id]);

  const handleStartGame = () => {
    if (room_id) {
      StartGame(room_id).then((res) => {
        if (res?.success) {
          navigate(`/gameTable/${room_id}`);
        } else {
          toast.error(room_id);
          toast.error(res?.success);
          toast.error("無法開始遊戲");
        }
      });
    }
  };

  const copyRoomCode = () => {
    navigator.clipboard.writeText(gameState?.room_id || "");
    toast.success("已複製房間代碼");
  };

  return (
    <Layout showBackButton>
      <div className="text-center space-y-4 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">等待玩家加入...</h2>
        <p>房間人數：{players.length}</p>
        <p>初始金額：{gameState?.options.buy_in}</p>
        <p>大盲注：{gameState?.options.big_blind}</p>
        <p>小盲注：{gameState?.options.small_blind}</p>
        <p>超時時長：{gameState?.options.timeout_seconds}</p>
        <div className="text-black">
          <RoomCode code={gameState?.room_id || ""} />
          <Button
            variant="outline"
            className="w-full border-purple-600 text-purple-400 hover:bg-purple-900/20"
            onClick={copyRoomCode}
          >
            <Copy className="mr-2 h-4 w-4" />
            複製代碼
          </Button>
        </div>
        <div className="grid grid-cols-1 gap-3">
          {players.map((player) => (
            <div
              key={player.sid}
              className="flex justify-between items-center p-3 bg-gray-800 rounded-lg"
            >
              <span>{player.name}</span>
            </div>
          ))}
        </div>
        {gameState?.host_id === user?.email ? (
          <Button
            className="w-full mt-6"
            onClick={handleStartGame}
            disabled={players.length < 2}
          >
            {players.length >= 2 ? "開始遊戲" : "等待玩家加入"}
          </Button>
        ) : (
          <p className="mt-6 text-yellow-400">請等待房主開始遊戲...</p>
        )}
      </div>
    </Layout>
  );
}

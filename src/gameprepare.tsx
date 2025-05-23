// src/pages/GamePreparationPage.tsx
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout";
import { useParams } from "react-router-dom";
import { useUser } from "./context/use-user";
import { useEffect, useState } from "react";
import { StartGame, type PublicPlayerData } from "./lib/api";

export default function GamePreparationPage() {
  const room_id = useParams().roomId;
  const { user, gameState } = useUser();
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
    }
  }, [gameState, room_id]);

  const handleStartGame = () => {
    if (room_id) StartGame(room_id);
  };

  return (
    <Layout showBackButton>
      <div className="text-center space-y-4 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">等待玩家加入...</h2>
        <p>房間人數：{players.length}</p>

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

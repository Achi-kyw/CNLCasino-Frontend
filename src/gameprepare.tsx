// src/pages/GamePreparationPage.tsx
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout";
import { useParams } from "react-router-dom";
import { useUser } from "./context/use-user";
import { useEffect, useState } from "react";
import type { PublicPlayerData } from "./lib/api";

interface GamePreparationPageProps {
  isRoomMaster: boolean;
}

export default function GamePreparationPage({
  isRoomMaster,
}: GamePreparationPageProps) {
  const room_id = useParams().roomId;
  const { gameState } = useUser();
  const [players, setPlayer] = useState<PublicPlayerData[]>([]);

  useEffect(() => {
    if (gameState) setPlayer(gameState?.players);
  }, [gameState]);

  const handleStartGame = () => {
    // send start game signal
    alert("Game started!");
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

        {isRoomMaster ? (
          <Button className="w-full mt-6" onClick={handleStartGame}>
            開始遊戲
          </Button>
        ) : (
          <p className="mt-6 text-yellow-400">請等待房主開始遊戲...</p>
        )}
      </div>
    </Layout>
  );
}

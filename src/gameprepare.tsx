// src/pages/GamePreparationPage.tsx
import { useState } from "react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout";

type Player = {
  id: string;
  name: string;
  avatarUrl?: string;
  isReady: boolean;
};

type GameRoom = {
  id: string;
  players: Player[];
  roomMasterId: string;
};

interface GamePreparationPageProps {
  isRoomMaster: boolean;
}

export default function GamePreparationPage({
  isRoomMaster,
}: GamePreparationPageProps) {
  const [room, setRoom] = useState<GameRoom>({
    id: "room-123",
    roomMasterId: "1",
    players: [
      { id: "1", name: "Alice", isReady: true },
      { id: "2", name: "Bob", isReady: true },
      { id: "3", name: "Charlie", isReady: true },
    ],
  });

  const readyCount = room.players.filter((p) => p.isReady).length;

  const handleStartGame = () => {
    // send start game signal
    alert("Game started!");
  };

  return (
    <Layout showBackButton>
      <div className="text-center space-y-4 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">等待玩家加入...</h2>
        <p>
          房間人數：{readyCount} / {room.players.length}
        </p>

        <div className="grid grid-cols-1 gap-3">
          {room.players.map((player) => (
            <div
              key={player.id}
              className="flex justify-between items-center p-3 bg-gray-800 rounded-lg"
            >
              <span>{player.name}</span>
              <span
                className={`text-sm font-semibold ${
                  player.isReady ? "text-green-400" : "text-red-400"
                }`}
              >
                {player.isReady ? "已準備" : "尚未準備"}
              </span>
            </div>
          ))}
        </div>

        {isRoomMaster ? (
          <Button
            className="w-full mt-6"
            disabled={readyCount < room.players.length}
            onClick={handleStartGame}
          >
            開始遊戲
          </Button>
        ) : (
          <p className="mt-6 text-yellow-400">請等待房主開始遊戲...</p>
        )}
      </div>
    </Layout>
  );
}

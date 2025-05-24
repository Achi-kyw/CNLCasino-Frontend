"use client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PokerCard, type Rank, type Suit } from "@/components/pokercard";
import {type PublicPlayerData} from "@/lib/api"
import { type GameState } from "@/lib/api"; 

type PlayerOnTableProps = {
  gameState: GameState;
  player: PublicPlayerData;
  x: number;
  y: number;
};

export function PlayerOnTable({ gameState,player, x, y }: PlayerOnTableProps) {
  const highlightClass = gameState.current_turn_sid === player.sid
    ? "ring-3 ring-yellow-400 ring-offset-2 shadow-yellow-500/80 shadow-lg"
    : "border border-purple-400";
  console.log(player.hand);
  return (
    <foreignObject
      x={x - 75}
      y={y - 40}
      width={160}
      height={100}
      style={{ overflow: "visible" }}
    >
      <div className="flex flex-col items-center space-y-1 text-white">
        {/* Cards */}
        <div className="flex gap-1">
        {player.hand.map((card, i) => (
          <PokerCard key={i} rank={card.rank} suit={card.suit} />
        ))}
        </div>

        {/* Player Info */}
        <div
          className={`bg-purple-800/90 rounded-full px-2 py-1 flex items-center gap-2 text-xs font-medium shadow-md w-[150px] justify-center transition ${highlightClass}`}
        >
          <Avatar className="w-6 h-6">
            <AvatarFallback className="text-white bg-purple-600">
              {player.name[0]}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col leading-tight text-left">
            <span className="text-white text-sm truncate">{player.name}</span>
            <span className="text-purple-300 text-[11px] font-normal">
              ${player.chips}
            </span>
          </div>
        </div>
      </div>
    </foreignObject>
  );
}

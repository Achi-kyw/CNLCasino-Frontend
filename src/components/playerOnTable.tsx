"use client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PokerCard, type Rank, type Suit } from "@/components/pokercard";

type Player = {
  name: string;
  avatarUrl?: string;
  chips: number;
  isActing: boolean;
  hand: { rank: Rank; suit: Suit }[];
  lastAction?: string;
};

type PlayerOnTableProps = {
  player: Player;
  x: number;
  y: number;
};

export function PlayerOnTable({ player, x, y }: PlayerOnTableProps) {
  return (
    <foreignObject
      x={x - 75}
      y={y - 35}
      width={150}
      height={90}
      style={{ overflow: "visible" }}
    >
      <div className="flex flex-col items-center space-y-1">
        {/* Last action label */}
        {player.lastAction && (
          <span className="text-[12px] text-black-700 bg-white px-2 py-0.5 rounded-full shadow">
            {player.lastAction}
          </span>
        )}

        {/* Cards */}
        <div className="flex gap-1">
          {player.hand.map((card, i) => (
            <PokerCard key={i} rank={card.rank} suit={card.suit} />
          ))}
        </div>

        {/* Info bar */}
        <div className="bg-white rounded-full shadow px-2 py-1 flex items-center space-x-2 text-xs font-semibold w-[150px] max-h-[60px] justify-center">
          <Avatar className="w-6 h-6">
            <AvatarImage src={player.avatarUrl || ""} />
            <AvatarFallback>{player.name[0]}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col leading-none text-left">
            <span className="text-gray-800 text-sm">{player.name}</span>
            <span className="text-gray-600 text-[10px] font-normal">
              ${player.chips}
            </span>
          </div>
        </div>
      </div>
    </foreignObject>
  );
}

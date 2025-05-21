"use client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PokerCard, type Rank, type Suit } from "@/components/pokercard"; // adjust path accordingly

type Player = {
  name: string;
  avatarUrl?: string;
  chips: number;
  isActing: boolean;
  hand: { rank: Rank; suit: Suit }[]; 
};

type PlayerOnTableProps = {
  player: Player;
  x: number;
  y: number;
};

export function PlayerOnTable({ player, x, y }: PlayerOnTableProps) {
  const cardOffset = 30;

  return (
    <foreignObject
      x={x - 90}
      y={y - 40}
      width={180}
      height={80}
      style={{ overflow: "visible" }}
    >
      <div className="flex flex-col items-center space-y-1">
        {/* Cards */}
        <div className="flex gap-1">
          {player.hand.map((card, i) => (
            <PokerCard key={i} rank={card.rank} suit={card.suit} />
          ))}
        </div>

        {/* Info bar */}
        <div className="bg-white rounded-full shadow px-4 py-2 flex items-center space-x-3 text-sm font-semibold min-w-[180px] max-h-[80px] justify-center">
          <Avatar className="w-8 h-8">
            <AvatarImage src={player.avatarUrl || ""} />
            <AvatarFallback>{player.name[0]}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col leading-none text-left">
            <span className="text-gray-800 text-base">{player.name}</span>
            <span className="text-gray-600 text-sm font-normal">
              ${player.chips}
            </span>
          </div>
        </div>
      </div>
    </foreignObject>
  );
}

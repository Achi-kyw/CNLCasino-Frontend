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
  const highlightClass = player.isActing
    ? "ring-2 ring-yellow-400 ring-offset-2 shadow-yellow-500/80 shadow-lg"
    : "border border-purple-400";

  return (
    <foreignObject
      x={x - 75}
      y={y - 40}
      width={160}
      height={100}
      style={{ overflow: "visible" }}
    >
      <div className="flex flex-col items-center space-y-1 text-white">
        {/* Last action */}
        {player.lastAction && (
          <span
            className={`text-[12px] px-2 py-0.5 rounded-full font-medium transition ${
              player.isActing
                ? "bg-yellow-400 text-black ring ring-yellow-300 ring-offset-1"
                : "text-purple-200 bg-purple-700/80"
            }`}
          >
            {player.lastAction}
          </span>
        )}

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
            <AvatarImage src={player.avatarUrl || ""} />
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

"use client";

import { PokerActionButtons } from "@/components/poker-action-button";
import { PlayerOnTable } from "@/components/playerOnTable"; // adjust the path if needed
import type { Rank, Suit } from "@/components/pokercard";
import { CommunityCards, type Phase } from "@/components/community-card";

const communityCards: { rank: Rank; suit: Suit }[] = [
  { rank: "A", suit: "hearts" },
  { rank: "K", suit: "clubs" },
  { rank: "Q", suit: "spades" },
  { rank: "2", suit: "diamonds" },
  { rank: "7", suit: "hearts" },
];

const phase: Phase = "pre-flop";

type EllipseTableProps = {
  playerCount: number; // 2–10
};

type Player = {
  name: string;
  avatarUrl?: string;
  chips: number;
  isActing: boolean;
  hand: { rank: Rank; suit: Suit }[];
};

export default function EllipseTable({ playerCount }: EllipseTableProps) {
  const width = 1300;
  const height = 800;
  const centerX = width / 2;
  const centerY = height / 2 - 50;

  const rx = width / 2 - 40;
  const ry = height / 2 - 40;
  const disToBorder = 80;

  // Mock players
  const players: Player[] = Array.from({ length: playerCount }).map((_, i) => ({
    name: `Player ${i + 1}`,
    avatarUrl: "",
    chips: 100 + i * 50,
    isActing: i === 0,
    hand: [
      { rank: "Q", suit: "spades" },
      { rank: "K", suit: "hearts" },
    ],
    lastAction: "check 100",
  }));

  // Identify the "bottom-center" player (max Y)
  const playerPositions = players.map((_, i) => {
    const angle = (2 * Math.PI * i) / playerCount - Math.PI / 2;
    const x = centerX - (rx - disToBorder) * Math.cos(angle);
    const y = centerY - (ry - disToBorder) * Math.sin(angle);
    return { x, y, index: i };
  });

  const handleAction = (
    action: "check" | "call" | "raise" | "fold" | "bet",
    amount?: number
  ) => {
    // Example: send to backend via socket.io or API
    console.log("Action selected:", action, amount);

    // For socket.io:
    // socket.emit("game_action", {
    //   room_id: currentRoomId, // you should define this in your state
    //   action_type: action,
    //   payload: amount ? { amount } : {},
    // });
  };

  // Mock game state
  const gameState = {
    currentStreetBetToMatch: 100,
    minNextRaiseIncrement: 50,
    bigBlind: 40,
    pot: 320, // ← add this
  };

  // Mock current player (bottom-center)
  const currentPlayer = players[0]; // assumes players[0] is you

  const playerBet = currentPlayer?.hand ? 100 : 0; // replace with real per-player bet value
  const playerChips = currentPlayer.chips;

  const currentBetToMatch = gameState.currentStreetBetToMatch;
  const minRaiseIncrement = gameState.minNextRaiseIncrement;
  const canCheck = currentBetToMatch === playerBet;
  const canBet = currentBetToMatch === 0;
  const canRaise = currentBetToMatch > 0;
  const callAmount = Math.max(0, currentBetToMatch - playerBet);
  const minRaise = currentBetToMatch + minRaiseIncrement;
  const maxRaise = playerChips + playerBet; // All-in allowed

  return (
    <div className="relative flex items-center justify-center min-h-screen bg-gray-900 text-white">
      <div className="absolute z-50 top-[240px] left-1/2 -translate-x-1/2 text-center">
        <div className="bg-yellow-400 text-black px-6 py-2 rounded-full shadow-lg text-2xl font-bold">
          Pot: ${gameState.pot}
        </div>
      </div>
      {/* Community cards */}
      <div className="absolute z-40 top-[340px] left-1/2 -translate-x-1/2">
        <CommunityCards phase={phase} cards={communityCards} />
      </div>

      {/* Poker table and players */}
      <svg width={width} height={height} style={{ overflow: "visible" }}>
        {/* Poker table ellipse */}
        <ellipse
          cx={centerX}
          cy={centerY}
          rx={rx}
          ry={ry}
          fill="#064e3b" // emerald-900
          stroke="#10b981" // emerald-500
          strokeWidth="6"
        />

        {/* Player positions */}
        {playerPositions.map(({ x, y, index }) => (
          <PlayerOnTable key={index} player={players[index]} x={x} y={y} />
        ))}
      </svg>

      {/* Action buttons under bottom player */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-gray-800 border-t border-gray-700 py-4">
        <div className="flex justify-center">
          <PokerActionButtons
            onAction={handleAction}
            canCheck={canCheck}
            canBet={canBet}
            canRaise={canRaise}
            callAmount={callAmount}
            minRaise={minRaise}
            maxRaise={maxRaise}
            bigBlind={gameState.bigBlind}
          />
        </div>
      </div>
    </div>
  );
}
"use client";

import React from "react";
import { PokerActionButtons } from "@/components/poker-action-button";
import { PlayerOnTable } from "@/components/playerOnTable"; // adjust the path if needed
import type { Rank, Suit } from "@/components/pokercard";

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
  }));

  // Identify the "bottom-center" player (max Y)
  const playerPositions = players.map((_, i) => {
    const angle = (2 * Math.PI * i) / playerCount - Math.PI / 2;
    const x = centerX - (rx - disToBorder) * Math.cos(angle);
    const y = centerY - (ry - disToBorder) * Math.sin(angle);
    return { x, y, index: i };
  });

  const bottomPlayer = playerPositions.reduce((max, p) =>
    p.y > max.y ? p : max
  );

  const handleAction = (
    action: "check" | "call" | "raise" | "fold",
    amount?: number
  ) => {
    console.log("Player chose:", action, amount);
    // TODO: integrate with your game logic
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen bg-gray-300">
      <svg width={width} height={height} style={{ overflow: "visible" }}>
        {/* Poker table ellipse */}
        <ellipse
          cx={centerX}
          cy={centerY}
          rx={rx}
          ry={ry}
          fill="#14532d"
          stroke="#0f766e"
          strokeWidth="6"
        />

        {/* Player positions */}
        {playerPositions.map(({ x, y, index }) => (
          <PlayerOnTable key={index} player={players[index]} x={x} y={y} />
        ))}
      </svg>

      {/* Action buttons under bottom player */}
      <div className="fixed bottom-8 left-0 right-0 flex justify-center z-50">
        <PokerActionButtons
          onAction={handleAction}
          canCheck={false}
          callAmount={50}
        />
      </div>
    </div>
  );
}
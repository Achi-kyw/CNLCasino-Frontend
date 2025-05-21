"use client";

import React from "react";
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
  const width = 1200;
  const height = 800;
  const centerX = width / 2;
  const centerY = height / 2;

  const rx = width / 2 - 40;
  const ry = height / 2 - 40;
  const disToBorder = 80;

  // Mock players
  const players: Player[] = Array.from({ length: playerCount }).map((_, i) => ({
    name: `Player ${i + 1}`,
    avatarUrl: "", // Replace with real URLs if available
    chips: 100 + i * 50,
    isActing: i === 0, // First player is acting
    hand: [
      { rank: "Q", suit: "spades" },
      { rank: "K", suit: "hearts" },
    ],
  }));

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900">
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
        {players.map((player, i) => {
          const angle = (2 * Math.PI * i) / playerCount - Math.PI / 2;
          const x = centerX - (rx - disToBorder) * Math.cos(angle);
          const y = centerY - (ry - disToBorder) * Math.sin(angle);
          return <PlayerOnTable key={i} player={player} x={x} y={y} />;
        })}
      </svg>
    </div>
  );
}

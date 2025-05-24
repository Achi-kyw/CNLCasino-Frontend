"use client";

import { PokerActionButtons } from "@/components/poker-action-button";
import { PlayerOnTable } from "@/components/playerOnTable";
import { CommunityCards, type Phase } from "@/components/community-card";
import { useUser } from "./context/use-user";
import { socket } from "./lib/api";

const phase: Phase = "pre-flop";

export default function EllipseTable() {
  const { user, gameState } = useUser();
  const width = 1300;
  const height = 800;
  const centerX = width / 2;
  const centerY = height / 2 - 50;
  const rx = width / 2 - 40;
  const ry = height / 2 - 40;
  const disToBorder = 80;

  if (!gameState || !user) return null;

  const rotatedPlayers = rotatePlayersToCurrentFirst(
    gameState.players,
    gameState.player_id
  );

  const playerPositions = rotatedPlayers.map((_, i) => {
    const angle = (2 * Math.PI * i) / rotatedPlayers.length - Math.PI / 2;
    const x = centerX - (rx - disToBorder) * Math.cos(angle);
    const y = centerY - (ry - disToBorder) * Math.sin(angle);
    return { x, y, index: i };
  });

  const currentPlayer = gameState.players.find(
    (p) => p.sid === gameState.player_id
  );
  const playerBet = currentPlayer?.current_bet ?? 0;
  const playerChips = currentPlayer?.chips ?? 0;

  const currentBetToMatch =
    gameState.current_turn_sid === gameState.player_id
      ? gameState.current_street_bet_to_match
      : 0;

  const minRaiseIncrement = gameState.min_next_raise_increment ?? 10;
  const canCheck = currentBetToMatch === playerBet;
  const canBet = currentBetToMatch === 0;
  const canRaise = currentBetToMatch > 0;
  const callAmount = Math.max(0, currentBetToMatch - playerBet);
  const minRaise = currentBetToMatch + minRaiseIncrement;
  const maxRaise = playerChips + playerBet;

  const communityCards = gameState.community_cards

  const handleAction = (
    action: "check" | "call" | "raise" | "fold" | "bet",
    amount?: number
  ) => {
    console.log("Action selected:", action, amount);
    socket.emit('game_action', {
      room_id: gameState.room_id,
      action_type: action, 
      payload: amount ? {amount: amount} : {}
  });
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen bg-gray-900 text-white">
      <div className="absolute z-50 top-[240px] left-1/2 -translate-x-1/2 text-center">
        <div className="bg-yellow-400 text-black px-6 py-2 rounded-full shadow-lg text-2xl font-bold">
          Pot: ${gameState.pot}
        </div>
      </div>

      <div className="absolute z-40 top-[340px] left-1/2 -translate-x-1/2">
        <CommunityCards phase={phase} cards={communityCards} />
      </div>

      <svg width={width} height={height} style={{ overflow: "visible" }}>
        <ellipse
          cx={centerX}
          cy={centerY}
          rx={rx}
          ry={ry}
          fill="#064e3b"
          stroke="#10b981"
          strokeWidth="6"
        />
        {playerPositions.map(({ x, y, index }) => (
          <PlayerOnTable
            key={index}
            player={rotatedPlayers[index]}
            x={x}
            y={y}
          />
        ))}
      </svg>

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
            bigBlind={gameState.options.big_blind as number}
          />
        </div>
      </div>
    </div>
  );
}

function rotatePlayersToCurrentFirst<T extends { sid: string }>(
  players: T[],
  currentPlayerSid: string
): T[] {
  const index = players.findIndex((p) => p.sid === currentPlayerSid);
  if (index === -1) return players;
  return [...players.slice(index), ...players.slice(0, index)];
}

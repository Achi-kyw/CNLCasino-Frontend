"use client";

import { PokerCard, type Rank, type Suit } from "@/components/pokercard";

export type Phase = "pre-flop" | "flop" | "turn" | "river" | "showdown";

type Card = {
  rank: Rank;
  suit: Suit;
};

interface CommunityCardsProps {
  phase: Phase;
  cards: Card[]; // up to 5 cards
}

const phaseToVisibleCount: Record<Phase, number> = {
  "pre-flop": 0,
  flop: 3,
  turn: 4,
  river: 5,
  showdown: 5,
};

export function CommunityCards({ phase, cards }: CommunityCardsProps) {
  const visibleCount = phaseToVisibleCount[phase];
  const visibleCards = cards.slice(0, visibleCount);

  return (
    <div className="flex gap-2 px-4 py-2 bg-[#0f766e] rounded-lg shadow-md">
      {Array.from({ length: 5 }).map((_, i) =>
        i < visibleCards.length ? (
          <PokerCard
            key={i}
            rank={visibleCards[i].rank}
            suit={visibleCards[i].suit}
          />
        ) : (
          <PokerCard key={i} faceDown />
        )
      )}
    </div>
  );
}

import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { type Rank, type Suit } from "../components/pokercard"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function parseCardString(card: string): { rank: Rank; suit: Suit } {
  const rank = card.slice(0, -1);
  const suitChar = card.slice(-1);
  const suitMap: Record<string, Suit> = {
    s: "spades",
    h: "hearts",
    d: "diamonds",
    c: "clubs",
  };
  return { rank: rank as Rank, suit: suitMap[suitChar] };
}
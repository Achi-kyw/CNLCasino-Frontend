
export type Rank = "A" | "K" | "Q" | "J" | "10" | "9" | "8" | "7" | "6" | "5" | "4" | "3" | "2";
export type Suit = "S" | "H" | "D" | "C";

const rankMap: Record<Rank, string> = {
  A: "ace",
  K: "king",
  Q: "queen",
  J: "jack",
  10: "10",
  9: "9",
  8: "8",
  7: "7",
  6: "6",
  5: "5",
  4: "4",
  3: "3",
  2: "2",
};
const suitMap: Record<Suit, string> = {
  S: "spades",
  H: "hearts",
  D: "diamonds",
  C: "clubs"
};
interface PokerCardProps {
  rank?: Rank
  suit?: Suit
  faceDown?: boolean
}

export function PokerCard({
  rank = "A",
  suit = "S",
  faceDown = false
}: PokerCardProps
) {
  const rankName = rankMap[rank];
  const suitName = suitMap[suit];
  const filename = `${rankName}_of_${suitName}.svg`;
  return faceDown ? (
    <img
      src={`/pokercard_imgs/back.svg`}
      alt={"Card back"}
      style={{
        width: "60px",
        height: "90px",
        display: "block",
      }}
    />
  ) : (
    <img
      src={`/pokercard_imgs/${filename}`}
      alt={`${rank}_of_${suit}`}
      style={{
        width: "60px",
        height: "90px",
        display: "block",
      }}
    />
  )
}
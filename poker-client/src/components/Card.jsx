const suitMap = {
  spades: "spades",
  hearts: "hearts",
  diamonds: "diamonds",
  clubs: "clubs",
};

const rankMap = {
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

export default function Card({ rank, suit, faceDown = false }) {
  const rankName = rankMap[rank];
  const suitName = suitMap[suit];
  const filename = faceDown ? "back.svg" : `${rankName}_of_${suitName}.svg`;

  return (
    <img
      src={`/cards/${filename}`}
      alt={faceDown ? "Card back" : `${rank}_of_${suit}`}
      style={{
        width: "60px",
        height: "90px",
        display: "block",
      }}
    />
  );

}

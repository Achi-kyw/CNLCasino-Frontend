import { PokerCard, type Rank, type Suit } from "@/components/pokercard";

const ranks: Rank[] = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"]
const suits: Suit[] = ["spades", "hearts", "diamonds", "clubs"]

const spadeCards = ranks.map((rank) => ({ suit:suits[0], rank }));
const heartCards = ranks.map((rank) => ({ suit:suits[1], rank }));
const diamondCards = ranks.map((rank) => ({ suit:suits[2], rank }));
const clubCards = ranks.map((rank) => ({ suit:suits[3], rank }));

export default function PokerCardTest() {
  return (
    <>
      <PokerCard faceDown />
      <div className="flex gap-5">
        {spadeCards.map((card, index) => (
          <PokerCard key={index} suit={card.suit} rank={card.rank} />
        ))}
      </div>
      <br/>
      <div className="flex gap-5">
        {heartCards.map((card, index) => (
          <PokerCard key={index} suit={card.suit} rank={card.rank} />
        ))}
      </div>
      <br/>
      <div className="flex gap-5">
        {diamondCards.map((card, index) => (
          <PokerCard key={index} suit={card.suit} rank={card.rank} />
        ))}
      </div>
      <br/>
      <div className="flex gap-5">
        {clubCards.map((card, index) => (
          <PokerCard key={index} suit={card.suit} rank={card.rank} />
        ))}
      </div>
    </>
  )
}
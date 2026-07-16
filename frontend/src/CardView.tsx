import { forwardRef } from 'react';
import type { Card } from './api';

// The trailing selector forces the suit symbols to render as monochrome text
// (not colored emoji) so the CSS color for red/black suits applies.
const SUIT_SYMBOLS: Record<string, string> = {
  Spades: '♠︎',
  Hearts: '♥︎',
  Diamonds: '♦︎',
  Clubs: '♣︎',
};

// Shorten rank for the card corner (e.g. "10" -> "10", "Jack" -> "J")
function shortRank(rank: string): string {
  if (rank === 'Ace') return 'A';
  if (rank === 'Jack') return 'J';
  if (rank === 'Queen') return 'Q';
  if (rank === 'King') return 'K';
  return rank;
}

interface Props {
  card: Card;
  index: number;
}

// forwardRef lets App attach a DOM ref so it can measure card positions for the FLIP animation
const CardView = forwardRef<HTMLDivElement, Props>(({ card, index }, ref) => {
  const isRed = card.suit === 'Hearts' || card.suit === 'Diamonds';
  const symbol = SUIT_SYMBOLS[card.suit];
  const rank = shortRank(card.rank);

  return (
    <div
      ref={ref}
      className={`card ${isRed ? 'red' : 'black'}`}
      title={card.name}
      // stagger the deal-in entrance
      style={{ animationDelay: `${index * 15}ms` }}
    >
      <span className="corner top">
        <span className="corner-rank">{rank}</span>
        <span className="corner-suit">{symbol}</span>
      </span>
      <span className="pip">{symbol}</span>
      <span className="corner bottom">
        <span className="corner-rank">{rank}</span>
        <span className="corner-suit">{symbol}</span>
      </span>
    </div>
  );
});

export default CardView;
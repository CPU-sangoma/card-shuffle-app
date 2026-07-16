export type Suit = 'Spades' | 'Hearts' | 'Diamonds' | 'Clubs';
export type Rank =
  | 'Ace'
  | '2'
  | '3'
  | '4'
  | '5'
  | '6'
  | '7'
  | '8'
  | '9'
  | '10'
  | 'Jack'
  | 'Queen'
  | 'King';

export interface Card {
  suit: Suit;
  rank: Rank;
  name: string; // e.g. "Ace of Spades"
}

export const SUITS: Suit[] = ['Spades', 'Hearts', 'Diamonds', 'Clubs'];
export const RANKS: Rank[] = ['Ace', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'Jack', 'Queen', 'King'];

// A function returning a float in [0, 1). Injectable so shuffling/sorting can be
// made deterministic in tests; defaults to Math.random in normal use.
export type Rng = () => number;

export function createDeck(): Card[] {
  const deck: Card[] = [];
  for (const suit of SUITS) {
    for (const rank of RANKS) {
      deck.push({ suit, rank, name: `${rank} of ${suit}` });
    }
  }
  return deck;
}

// Ordering used by merge sort: group by suit (Spades, Hearts, Diamonds, Clubs), then rank (Ace to King)
function bySuitValue(card: Card): number {
  return SUITS.indexOf(card.suit) * RANKS.length + RANKS.indexOf(card.rank);
}

// Ordering used by insertion sort: group by rank (all Aces, then all 2s...), then suit
function byRankValue(card: Card): number {
  return RANKS.indexOf(card.rank) * SUITS.length + SUITS.indexOf(card.suit);
}

// Fisher-Yates shuffle
export function shuffleDeck(deck: Card[], rng: Rng = Math.random): Card[] {
  const shuffled = [...deck];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Merge sort, ordered by suit
function mergeSort(deck: Card[]): Card[] {
  if (deck.length <= 1) return deck;
  const mid = Math.floor(deck.length / 2);
  const left = mergeSort(deck.slice(0, mid));
  const right = mergeSort(deck.slice(mid));

  const merged: Card[] = [];
  let i = 0;
  let j = 0;
  while (i < left.length && j < right.length) {
    if (bySuitValue(left[i]) <= bySuitValue(right[j])) {
      merged.push(left[i++]);
    } else {
      merged.push(right[j++]);
    }
  }
  return merged.concat(left.slice(i)).concat(right.slice(j));
}

// Insertion sort, ordered by rank
function insertionSort(deck: Card[]): Card[] {
  const sorted = [...deck];
  for (let i = 1; i < sorted.length; i++) {
    const current = sorted[i];
    let j = i - 1;
    while (j >= 0 && byRankValue(sorted[j]) > byRankValue(current)) {
      sorted[j + 1] = sorted[j];
      j--;
    }
    sorted[j + 1] = current;
  }
  return sorted;
}

// Randomly picks one of the two sorting methods and returns the sorted deck plus the method used.
// The two methods use different orderings so the result is visibly different.
export function sortDeck(deck: Card[], rng: Rng = Math.random): { deck: Card[]; method: string } {
  if (rng() < 0.5) {
    return { deck: mergeSort(deck), method: 'merge sort (by suit)' };
  }
  return { deck: insertionSort(deck), method: 'insertion sort (by rank)' };
}
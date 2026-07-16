import { describe, it, expect } from 'vitest';
import { createDeck, shuffleDeck, sortDeck, SUITS, RANKS, Card } from './deck';

// Helper: the multiset of card names, so we can compare decks regardless of order
function names(deck: Card[]): string[] {
  return deck.map((c) => c.name).sort();
}

describe('createDeck', () => {
  it('creates 52 unique cards', () => {
    const deck = createDeck();
    expect(deck).toHaveLength(52);
    expect(new Set(deck.map((c) => c.name)).size).toBe(52);
  });
});

describe('shuffleDeck', () => {
  it('returns a permutation (same 52 cards, none lost or duplicated)', () => {
    const deck = createDeck();
    const shuffled = shuffleDeck(deck);
    expect(shuffled).toHaveLength(52);
    expect(names(shuffled)).toEqual(names(deck));
  });

  it('does not mutate the input deck', () => {
    const deck = createDeck();
    const before = deck.map((c) => c.name);
    shuffleDeck(deck);
    expect(deck.map((c) => c.name)).toEqual(before);
  });

  it('is deterministic given a fixed RNG', () => {
    const deck = createDeck();
    const rng = () => 0.42;
    expect(names(shuffleDeck(deck, rng))).toEqual(names(shuffleDeck(deck, rng)));
  });
});

describe('sortDeck', () => {
  it('merge sort orders by suit, then rank', () => {
    const shuffled = shuffleDeck(createDeck());

    const { deck, method } = sortDeck(shuffled, () => 0);
    expect(method).toBe('merge sort (by suit)');
    const expected = SUITS.flatMap((s) => RANKS.map((r) => `${r} of ${s}`));
    expect(deck.map((c) => c.name)).toEqual(expected);
  });

  it('insertion sort orders by rank, then suit', () => {
    const shuffled = shuffleDeck(createDeck());

    const { deck, method } = sortDeck(shuffled, () => 0.9);
    expect(method).toBe('insertion sort (by rank)');
    const expected = RANKS.flatMap((r) => SUITS.map((s) => `${r} of ${s}`));
    expect(deck.map((c) => c.name)).toEqual(expected);
  });

  it('is a permutation regardless of method', () => {
    const shuffled = shuffleDeck(createDeck());
    expect(names(sortDeck(shuffled, () => 0).deck)).toEqual(names(shuffled));
    expect(names(sortDeck(shuffled, () => 0.9).deck)).toEqual(names(shuffled));
  });
});
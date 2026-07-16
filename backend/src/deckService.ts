import { Card, createDeck, shuffleDeck, sortDeck } from './deck';

// Holds the current deck and exposes the operations on it. This keeps the
// mutable state in one place instead of a module-global variable.

export class DeckService {
  private deck: Card[] = createDeck();

  getDeck(): Card[] {
    return this.deck;
  }

  shuffle(): Card[] {
    this.deck = shuffleDeck(this.deck);
    return this.deck;
  }

  sort(): { deck: Card[]; method: string } {
    const result = sortDeck(this.deck);
    this.deck = result.deck;
    return result;
  }

  reset(): Card[] {
    this.deck = createDeck();
    return this.deck;
  }
}
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { type Card, getDeck, shuffleDeck, sortDeck } from './api';
import CardView from './CardView';

export default function App() {
  const [deck, setDeck] = useState<Card[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [sortMethod, setSortMethod] = useState('');

  // FLIP animation state: the DOM node and last-known screen position of each card
  const cardRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const prevPositions = useRef<Map<string, DOMRect>>(new Map());

  // Load the deck once on mount
  useEffect(() => {
    load();
  }, []);

  // After the deck reorders, slide each card from its previous position to the new one (FLIP)
  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduceMotion) {
      cardRefs.current.forEach((el, name) => {
        const prev = prevPositions.current.get(name);
        if (!prev) return;
        const next = el.getBoundingClientRect();
        const dx = prev.left - next.left;
        const dy = prev.top - next.top;
        if (dx || dy) {
          el.animate(
            [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'translate(0, 0)' }],
            { duration: 500, easing: 'ease' }
          );
        }
      });
    }
    // Record current positions for the next reorder
    prevPositions.current.clear();
    cardRefs.current.forEach((el, name) => {
      prevPositions.current.set(name, el.getBoundingClientRect());
    });
  }, [deck]);

  async function load() {
    try {
      setLoading(true);
      setError('');
      const data = await getDeck();
      setDeck(data.deck);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  async function handleShuffle() {
    try {
      setLoading(true);
      setError('');
      setSortMethod('');
      const data = await shuffleDeck();
      setDeck(data.deck);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  async function handleSort() {
    try {
      setLoading(true);
      setError('');
      const data = await sortDeck();
      setDeck(data.deck);
      setSortMethod(data.method);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <header>
        <h1>Card Shuffle &amp; Sort</h1>
        <p className="subtitle">A deck of {deck.length} cards, shuffled and sorted by the backend.</p>
      </header>

      <div className="controls">
        <button onClick={handleShuffle} disabled={loading}>
          Shuffle
        </button>
        <button onClick={handleSort} disabled={loading}>
          Sort
        </button>
      </div>

      {sortMethod && (
        <p className="method">
          Sorted using <strong>{sortMethod}</strong>
        </p>
      )}
      {error && <p className="error">{error}</p>}

      <div className="deck">
        {deck.map((card, i) => (
          <CardView
            key={card.name}
            card={card}
            index={i}
            ref={(el) => {
              if (el) cardRefs.current.set(card.name, el);
              else cardRefs.current.delete(card.name);
            }}
          />
        ))}
      </div>
    </div>
  );
}
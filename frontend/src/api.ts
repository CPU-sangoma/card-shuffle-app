export interface Card {
  suit: string;
  rank: string;
  name: string;
}

// Backend base URL. Override with VITE_API_URL in a .env file if needed.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export async function getDeck(): Promise<{ deck: Card[] }> {
  const res = await fetch(`${API_URL}/api/deck`);
  if (!res.ok) throw new Error('Failed to load deck');
  return res.json();
}

export async function shuffleDeck(): Promise<{ deck: Card[] }> {
  const res = await fetch(`${API_URL}/api/deck/shuffle`, { method: 'POST' });
  if (!res.ok) throw new Error('Failed to shuffle deck');
  return res.json();
}

export async function sortDeck(): Promise<{ deck: Card[]; method: string }> {
  const res = await fetch(`${API_URL}/api/deck/sort`, { method: 'POST' });
  if (!res.ok) throw new Error('Failed to sort deck');
  return res.json();
}
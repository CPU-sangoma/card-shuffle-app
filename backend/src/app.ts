import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import swaggerUi from 'swagger-ui-express';
import { DeckService } from './deckService';
import { swaggerSpec } from './swagger';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// Interactive API docs
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

const deckService = new DeckService();

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Get the current deck
app.get('/api/deck', (req, res) => {
  res.json({ deck: deckService.getDeck() });
});

// Shuffle the deck
app.post('/api/deck/shuffle', (req, res) => {
  res.json({ deck: deckService.shuffle() });
});

// Sort the deck using one of two randomly chosen sorting methods
app.post('/api/deck/sort', (req, res) => {
  res.json(deckService.sort());
});

// Reset the deck back to ordered
app.post('/api/deck/reset', (req, res) => {
  res.json({ deck: deckService.reset() });
});

// 404 for anything else
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Card app backend running on port ${PORT}`);
});
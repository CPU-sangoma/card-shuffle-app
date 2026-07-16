# Card App Backend

Express + TypeScript API for the card shuffling and sorting application.

It keeps a standard 52-card deck in memory. Shuffling uses the Fisher-Yates
algorithm. Sorting randomly picks one of two sorting methods (merge sort or
insertion sort) and orders the deck by suit (Spades, Hearts, Diamonds, Clubs)
then rank (Ace to King). The response tells you which method was used.

## Setup

```bash
cd backend
npm install
npm run dev     # development (auto-restarts on changes)
# or
npm start
```

The server runs on port `5000` by default. Set `PORT` in a `.env` file to change it.

## API Endpoints

| Method | Endpoint            | Description                                                           |
| ------ | ------------------- | --------------------------------------------------------------------- |
| GET    | `/api/deck`         | Returns the current deck                                               |
| POST   | `/api/deck/shuffle` | Shuffles the deck and returns it                                       |
| POST   | `/api/deck/sort`    | Sorts the deck with a randomly chosen method and returns it + method   |

### Example responses

`GET /api/deck` and `POST /api/deck/shuffle`:

```json
{
  "deck": [ { "suit": "Spades", "rank": "Ace", "name": "Ace of Spades" }, ... ]
}
```

`POST /api/deck/sort`:

```json
{
  "deck": [ ... ],
  "method": "merge sort"
}
```
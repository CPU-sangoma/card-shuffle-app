# Card Shuffle & Sort

A MERN-style web application that shuffles and sorts a standard 52-card deck.
The **backend** (Node.js + Express + TypeScript) holds the deck and implements
the shuffling and sorting logic; the **frontend** (React + TypeScript + Vite)
displays the deck and provides Shuffle and Sort buttons.

- **Shuffle** uses the Fisher–Yates algorithm.
- **Sort** randomly picks one of two sorting methods and reports which it used:
  - **merge sort** — orders the deck by suit, then rank
  - **insertion sort** — orders the deck by rank, then suit

  The two methods use different orderings, so the result is visibly different.

## Project structure

​```
card-app/
├── backend/    Express + TypeScript API
└── frontend/   React + TypeScript (Vite) UI
​```

## Prerequisites

- Node.js 18+ and npm

## Running the app

The app has two parts. Start the **backend first**, then the **frontend**, each
in its own terminal.

### 1. Backend (http://localhost:4000)

​```bash
cd backend
npm install
npm run dev
​```

Interactive API docs are available at http://localhost:5000/api-docs.

### 2. Frontend (http://localhost:5173)

​```bash
cd frontend
npm install
npm run dev
​```

Open the URL Vite prints (default http://localhost:5173). The backend must be
running for the UI to load the deck.

## API

| Method | Endpoint            | Description                                                          |
| ------ | ------------------- | -------------------------------------------------------------------- |
| GET    | `/api/deck`         | Returns the current deck                                             |
| POST   | `/api/deck/shuffle` | Shuffles the deck and returns it                                     |
| POST   | `/api/deck/sort`    | Sorts the deck with a randomly chosen method and returns it + method |
| POST   | `/api/deck/reset`   | Resets the deck back to ordered                                      |
| GET    | `/health`           | Health check                                                         |

## Tests

Both halves have tests:

​```bash
cd backend && npm test     # deck logic (shuffle/sort correctness)
cd frontend && npm test    # UI components (rendering + button behavior)
​```

## Tech stack

- **Backend:** Node.js, Express, TypeScript, Vitest
- **Frontend:** React, TypeScript, Vite, Vitest, React Testing Library
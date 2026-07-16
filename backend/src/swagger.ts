// OpenAPI spec for the Card App API, served via Swagger UI at /api-docs
export const swaggerSpec = {
  openapi: '3.0.0',
  info: {
    title: 'Card App API',
    version: '1.0.0',
    description:
      'API for shuffling and sorting a standard 52-card deck. The deck is held in memory. ' +
      'Shuffling uses Fisher-Yates. Sorting randomly picks merge sort or insertion sort and reports which was used.',
  },
  servers: [{ url: 'http://localhost:4000', description: 'Local server' }],
  components: {
    schemas: {
      Card: {
        type: 'object',
        properties: {
          suit: { type: 'string', example: 'Spades' },
          rank: { type: 'string', example: 'Ace' },
          name: { type: 'string', example: 'Ace of Spades' },
        },
      },
      DeckResponse: {
        type: 'object',
        properties: {
          deck: { type: 'array', items: { $ref: '#/components/schemas/Card' } },
        },
      },
      SortResponse: {
        type: 'object',
        properties: {
          deck: { type: 'array', items: { $ref: '#/components/schemas/Card' } },
          method: { type: 'string', example: 'merge sort' },
        },
      },
    },
  },
  paths: {
    '/api/deck': {
      get: {
        summary: 'Get the current deck',
        tags: ['Deck'],
        responses: {
          '200': {
            description: 'The current deck',
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/DeckResponse' } },
            },
          },
        },
      },
    },
    '/api/deck/shuffle': {
      post: {
        summary: 'Shuffle the deck (Fisher-Yates)',
        tags: ['Deck'],
        responses: {
          '200': {
            description: 'The shuffled deck',
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/DeckResponse' } },
            },
          },
        },
      },
    },
    '/api/deck/sort': {
      post: {
        summary: 'Sort the deck using a randomly chosen method',
        tags: ['Deck'],
        responses: {
          '200': {
            description: 'The sorted deck and the sorting method that was used',
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/SortResponse' } },
            },
          },
        },
      },
    },
  },
};
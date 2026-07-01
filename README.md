# Ping Check v1 - Backend API Server

A minimal Express.js backend server for the ping-check-v1 project providing health and status endpoints.

## Features

- GET `/api/ping` - Returns service identification with timestamp
- GET `/api/health` - Returns service health status
- CORS enabled for frontend development
- Request logging middleware
- Error handling
- Environment-based configuration

## API Endpoints

### GET /api/ping
**Response (200 OK):**
```json
{
  "message": "pong",
  "service": "ping-check-v1",
  "timestamp": "2026-07-01T19:03:00.000Z"
}
```

### GET /api/health
**Response (200 OK):**
```json
{
  "status": "ok"
}
```

## Quick Start

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy environment variables:
   ```bash
   cp .env.example .env
   ```
4. Start the server:
   ```bash
   npm start
   ```
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

The server will run on `http://localhost:3001` by default.

## Testing

Run the test suite:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

### Manual Testing with cURL

Test the ping endpoint:
```bash
curl http://localhost:3001/api/ping
```

Test the health endpoint:
```bash
curl http://localhost:3001/api/health
```

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| PORT | 3001 | Server port |
| NODE_ENV | development | Node environment |
| CORS_ORIGIN | http://localhost:3000 | Allowed CORS origin |
| LOG_LEVEL | info | Logging level |
| APP_NAME | ping-check-v1 | Application name |

## Project Structure

```
src/
├── app.js              # Express app configuration
├── server.js           # Server entry point
├── routes/
│   ├── ping.js        # Ping endpoint routes
│   └── health.js      # Health endpoint routes
├── controllers/
│   ├── pingController.js
│   └── healthController.js
├── middleware/
│   └── logger.js      # Request logging middleware
└── utils/
    └── timestamp.js   # Timestamp utility
```

## Development

- Uses `nodemon` for automatic restart during development
- ES6+ JavaScript with CommonJS modules
- Basic request logging for debugging
- Error handling for 404 and 500 responses

## Dependencies

- **express**: Web framework
- **cors**: Cross-Origin Resource Sharing middleware
- **dotenv**: Environment variable management

## Dev Dependencies

- **nodemon**: Development server with auto-reload
- **jest**: Testing framework
- **supertest**: HTTP assertion testing

## License

MIT

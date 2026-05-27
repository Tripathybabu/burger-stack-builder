# Burger Builder — Backend

Express REST API for the Burger Builder app, backed by MongoDB.

## Tech Stack

- Node.js + Express 4
- MongoDB + Mongoose 8
- dotenv, CORS, nodemon

## Prerequisites

- Node.js >= 14
- MongoDB instance (local or Atlas)

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   Create a `.env` file in this directory:

   ```env
   MONGO_URI=mongodb://localhost:27017/burger-builder
   PORT=5000
   ```

3. **Start the server**

   ```bash
   npm start
   ```

   The server starts on `http://localhost:5000` with hot-reload via nodemon.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/orders` | Fetch all orders |
| POST | `/api/orders` | Place a new order |

## Project Structure

```
Backend/
├── models/
│   └── Order.js      # Mongoose schema for an order
├── server.js         # Express app entry point
├── .env              # Environment variables (not committed)
└── package.json
```

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `MONGO_URI` | — | MongoDB connection string (required) |
| `PORT` | `5000` | Port the server listens on |

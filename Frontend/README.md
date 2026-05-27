# Burger Builder — Frontend

React-based UI for building and ordering custom burgers.

## Tech Stack

- React 18
- Axios (HTTP requests)
- Create React App

## Prerequisites

- Node.js >= 14
- Backend server running on `http://localhost:5000`

## Getting Started

```bash
# Install dependencies
npm install

# Start development server (runs on http://localhost:3000)
npm start
```

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm start` | Start development server |
| `npm run build` | Create production build in `build/` |
| `npm test` | Run test suite |
| `npm run eject` | Eject from Create React App (irreversible) |

## Project Structure

```
src/
├── components/
│   ├── BurgerVisualizer.js   # Live burger preview
│   ├── SliceControls.js      # Add/remove ingredient controls
│   ├── CartCheckout.js       # Order summary and checkout
│   └── OrderSuccess.js       # Post-order confirmation screen
├── App.js                    # Root component
└── constants.js              # Shared constants (ingredient list, prices, etc.)
```

## Environment Variables

Create a `.env` file in this directory if you need to override defaults:

```
REACT_APP_API_URL=http://localhost:5000
```

> The default API proxy is already configured in `package.json` to forward requests to `http://localhost:5000`.

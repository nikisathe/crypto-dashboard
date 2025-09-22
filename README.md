Crypto Dashboard

A real-time cryptocurrency dashboard built with React, displaying market data, trending coins, top gainers/losers, and detailed coin information. Powered by the CoinGecko public API.

Table of Contents

Project Overview

Tech Stack

Architecture

Design Patterns

Setup & Run Instructions

API Key Instructions

Assumptions & Limitations

Future Improvements

Project Overview

This project provides:

Live cryptocurrency market data (price, market cap, volume).

Trending coins highlights.

Top Gainers and Losers over 24 hours.

Search and sort functionality for all coins.

Pagination for large datasets.

Detailed coin modal with extra information.

All data is fetched using the CoinGecko public API (no authentication required for public endpoints).

Tech Stack

Frontend: React 18, JSX, Tailwind CSS

State Management: React Hooks (useState, useEffect, useMemo, useCallback)

Data Fetching: fetch with custom service wrapper

Utilities: Debounce hook for search input



Architecture

Component-based structure:

App.jsx – main container & state management

components/HighlightCard.jsx – trending/top gainers/losers cards

components/CoinTable.jsx – main coin table

components/CoinDetailModal.jsx – coin details modal

components/Pagination.jsx – pagination control

components/Spinner.jsx – loading indicator

Services layer:

services/coingeckoService.js – handles API requests

Hooks layer:

hooks/useDebounce.js – debounce input for search

Utilities:

utils/formatter.js – number and currency formatting functions

Data Flow:

App State -> fetchMarkets / fetchTrending -> setCoins / setTrending
  -> CoinTable / HighlightCard -> UI
Search / Sort / Pagination -> useMemo filteredAndSortedCoins -> Table Rendering

Design Patterns Used

Container/Presentational pattern

App.jsx manages data fetching & state

CoinTable / HighlightCard focus on rendering only

Custom Hooks

useDebounce for debounced input logic

Service Layer / API abstraction

All API calls centralized in coingeckoService.js

Memoization

useMemo to optimize expensive filtering/sorting

Callback memoization

useCallback to prevent unnecessary re-renders

Rationale:

Improves maintainability, readability, and testability.

Separation of concerns between UI and data logic.

Optimizes performance for large datasets.

Setup & Run Instructions

Clone the repo:

git clone https://github.com/yourusername/crypto-dashboard.git
cd crypto-dashboard


Install dependencies:

npm install
# or
yarn install


Create .env file:

cp .env.example .env


Start the development server:

npm run dev
# or
yarn dev


Open your browser at http://localhost:5173.

API Key Instructions

This project uses the CoinGecko Public API, which does not require an API key.

If you want to use the Pro API, create an account at CoinGecko API
 and obtain a key.

Add the key to .env:

# .env.example
REACT_APP_CG_API_KEY=your_pro_api_key_here


In your service file, you can optionally include the key in headers for Pro API requests:

headers['x-cg-pro-api-key'] = process.env.REACT_APP_CG_API_KEY;



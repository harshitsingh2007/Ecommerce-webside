# E-Commerce Product & Cart Manager

Express 5 inventory & cart backend (`server/`) paired with an accessible vanilla JavaScript management frontend (`frontend/`).

## Features

- **Product Inventory API**: CRUD endpoints, keyword/category search, stock delta adjustments, stats summary, and CSV export (`/api/products/export.csv`).
- **Cart & Stock-Validated Checkout**: `/api/cart` basket operations and atomic stock-checked checkout.
- **Safe Frontend Rendering**: Escaped DOM updates replacing unsafe HTML interpolation, live inventory counters, and category filters.

## Scripts

```bash
npm install
npm start   # Start server on http://localhost:4000
npm test    # Run unit and HTTP API integration tests
```

# Custom Backend Setup

This project includes a lightweight custom backend (Node + Express + SQLite) that serves the static site and exposes API endpoints for products and contact form submissions.

## Quick start

```bash
npm install
npm run seed
npm run dev
```

Then open: `http://localhost:3000`

## API endpoints

### `GET /api/products`
Returns all products in popularity order.

### `GET /api/products/:slug`
Returns a single product by slug.

### `POST /api/contact`
Accepts JSON:

```json
{
  "name": "Ada Lovelace",
  "email": "ada@example.com",
  "message": "Hello!"
}
```

## Notes

- The database is stored at `data/site.db` (ignored by Git).
- Seed data comes from `data/seed.js`.
- The contact form on the site is wired to `POST /api/contact`.

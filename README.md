# Northwind News Portal (Live Hosting Ready)

This project is now configured for live deployment with:
- `MongoDB Atlas` as the database
- `Render` for Node/Express hosting
- `Vercel` support via serverless API + static frontend routing

## Project Structure

- `frontend/index.html`
- `frontend/css/styles.css`
- `frontend/js/config.js`
- `frontend/js/app.js`
- `backend/server.js`
- `backend/db.js`
- `backend/data/sample-data.js`
- `api/index.js` (Vercel serverless entry)
- `vercel.json`
- `.env.example`
- `package.json` (root)
- `backend/package.json`

## Environment Variables

Use `.env.example` as reference:

- `MONGODB_URI` (required)
- `MONGODB_DB` (optional, default: `newsportal`)
- `CORS_ORIGINS` (optional, comma-separated)
- `SERVE_FRONTEND` (`true` for Render fullstack, `false` for API-only mode)
- `NODE_ENV`
- `PORT`

## Local Run

1. Install dependencies from project root:

```bash
npm install
```

2. Create `.env` from `.env.example` and set your MongoDB Atlas URI.

3. Run:

```bash
npm run dev
```

4. Open `http://localhost:3000`

## Deploy Option A: Render (Single Service)

Use this if you want frontend + backend on one Render URL.

1. Create a Render Web Service from this repo.
2. Build command: `npm install`
3. Start command: `npm start`
4. Set env vars:
- `MONGODB_URI`
- `MONGODB_DB`
- `SERVE_FRONTEND=true`
- `NODE_ENV=production`
5. Open your Render URL.

## Deploy Option B: Vercel + MongoDB Atlas (Same Project)

Use this if you deploy the whole project on Vercel.

1. Import this repo in Vercel.
2. Vercel will use `vercel.json` (`api/index.js` + `frontend/*`).
3. Set env vars in Vercel:
- `MONGODB_URI`
- `MONGODB_DB`
- `NODE_ENV=production`
4. Deploy.

## Deploy Option C: Vercel Frontend + Render API

Use this if frontend is on Vercel and API is on Render.

1. Deploy backend to Render with:
- `SERVE_FRONTEND=false`
- `MONGODB_URI`
- `MONGODB_DB`
- `CORS_ORIGINS=https://your-frontend.vercel.app`
2. In `frontend/js/config.js`, set:

```js
window.NEWS_PORTAL_CONFIG = {
  API_BASE_URL: "https://your-render-api.onrender.com"
};
```

3. Deploy frontend to Vercel.

## API Endpoints

- `GET /api/health`
- `GET /api/categories`
- `POST /api/categories`
- `GET /api/authors`
- `POST /api/authors`
- `GET /api/authors/:id`
- `GET /api/articles?search=&category=&author=&sort=latest|popular&limit=&offset=`
- `POST /api/articles`
- `GET /api/articles/:id`
- `GET /api/articles/:id/comments`
- `POST /api/articles/:id/comments`
- `GET /api/search?q=`

## Notes

- First startup seeds MongoDB with `backend/data/sample-data.js` if the collections are empty.
- Numeric `id` fields are preserved for frontend compatibility.
- `frontend/js/config.js` controls cross-domain API base URL in production.

# Developer Manual

## Prerequisites
- Node.js installed.
- A Supabase project.
- API keys for:
  - Edamam Nutrition API
  - OpenWeather
  - API Ninjas Exercises

## Local setup

### 1) Supabase database schema
Run the SQL in:
- `docs/db-schema.sql`

### 2) Server environment variables
Copy:
- `server/.env.example` → `server/.env`

Fill in:
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `EDAMAM_APP_ID`, `EDAMAM_APP_KEY`
- `OPENWEATHER_API_KEY`
- `API_NINJAS_KEY`

### 3) Client environment variables
Copy:
- `client/.env.example` → `client/.env`

Set:
- `VITE_API_BASE_URL` (default `http://localhost:3000`)

### 4) Install dependencies

```bash
npm install
npm install --prefix server
npm install --prefix client
```

## Running locally

### Run both client + server

```bash
npm run dev
```

- Server: `http://localhost:3000`
- Client: `http://localhost:5173`

## Tests
Server tests are configured via Vitest (lightweight). Run:

```bash
npm test
```

## Server API
See:
- `docs/api.md`

## Known bugs / limitations
- If external API keys are missing, the dashboard recommendation endpoint will return errors.
- The weekly chart on the dashboard is currently a placeholder (wired to sample data).

## Roadmap
- Add real weekly aggregates from Supabase logs (calories totals, workouts/week).
- Add optional Supabase Auth and per-user data isolation.
- Add caching to reduce external API calls.

## Secret handling
- Do not commit `.env` files.
- The password included in `Project-Requirements.md` should be treated as compromised; rotate it in Supabase before deployment.


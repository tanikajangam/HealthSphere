# HealthSphere API

Base URL (local): `http://localhost:3000`

All endpoints are served by the Express server in `server/`.

## Health

### GET `/health`
- **Purpose**: quick server health check.
- **Response**: `{ "ok": true }`

## Logs (Supabase-backed)

### GET `/api/logs/daily?date=YYYY-MM-DD`
- **Purpose**: retrieve the day’s logs from Supabase (nutrition/workouts/check-ins).
- **Query params**:
  - `date` (required): `YYYY-MM-DD`
- **Response shape**:
  - `{ date, nutritionLogs: [], workoutLogs: [], checkins: [] }`

### POST `/api/logs/nutrition`
- **Purpose**: call Edamam Nutrition API, compute macros, **save** to Supabase.
- **Body**:
  - `date` (required): `YYYY-MM-DD`
  - `foodText` (required): string (e.g. `"1 cup rice"`)
- **Response**:
  - `{ saved: <row> }`

### POST `/api/logs/workout`
- **Purpose**: save a workout log to Supabase.
- **Body**:
  - `date` (required): `YYYY-MM-DD`
  - `muscle` (required)
  - `difficulty` (optional)
  - `exerciseName` (required)
  - `equipment` (optional)
  - `notes` (optional)
  - `rawApiJson` (optional)
- **Response**:
  - `{ saved: <row> }`

### POST `/api/checkins`
- **Purpose**: save (upsert) a daily check-in to Supabase.
- **Body**:
  - `date` (required): `YYYY-MM-DD`
  - `mood` (optional)
  - `reflection` (optional)
- **Response**:
  - `{ saved: <row> }`

## Recommendations (external APIs, aggregated)

### GET `/api/recommendations/today?city=...&muscle=...&difficulty=...`
- **Purpose**: call Weather + Exercises + ZenQuotes and return a single combined payload for the dashboard.
- **Query params**:
  - `city` (optional, default `College Park`)
  - `muscle` (optional, default `chest`)
  - `difficulty` (optional, default `beginner`)
- **Response**:
  - `{ inputs, weather, workout, quote }`


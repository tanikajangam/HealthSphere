# Vercel deployment (monorepo)

This repo is split into:
- `client/` (Vite React frontend)
- `server/` (Express API)

The simplest Vercel setup is **two Vercel projects**.

## Deploy the API (server)
1. Create a new Vercel project pointing at this GitHub repo.
2. In Vercel project settings:
   - **Root Directory**: `server`
   - **Build Command**: leave default (not needed for Express)
   - **Output Directory**: leave blank
3. Add environment variables (same names as `server/.env.example`).
4. Deploy.

Your API base URL will look like: `https://<server-project>.vercel.app`

## Deploy the frontend (client)
1. Create another Vercel project pointing at the same repo.
2. In settings:
   - **Root Directory**: `client`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Add environment variables:
   - `VITE_API_BASE_URL` = your server URL from above
4. Deploy.

## Notes
- Keep all secrets on the **server**. Never expose external API keys in the client.
- Rotate any password that was committed in plaintext (the one in `Project-Requirements.md`).


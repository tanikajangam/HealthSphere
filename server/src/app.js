import cors from 'cors';
import express from 'express';

import { getEnv } from './env.js';
import { apiRouter } from './routes/api.js';

export function createApp() {
  const env = getEnv();

  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.use(cors());

  app.get('/health', (_req, res) => res.json({ ok: true }));
  app.use('/api', apiRouter);

  return app;
}
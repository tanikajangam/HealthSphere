import request from 'supertest';
import { describe, expect, it } from 'vitest';

process.env.PORT = '3000';
process.env.CLIENT_ORIGIN = 'http://localhost:5173';
process.env.SUPABASE_URL = 'https://example.supabase.co';
process.env.SUPABASE_ANON_KEY = 'test_key';

describe('server', () => {
  it('GET /health returns ok', async () => {
    const { createApp } = await import('./app.js');
    const app = createApp();
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ ok: true });
  });
});


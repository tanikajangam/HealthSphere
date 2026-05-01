const defaultBaseUrl = 'http://localhost:3000';

export const API_BASE_URL: string = (import.meta as any).env?.VITE_API_BASE_URL || defaultBaseUrl;

export async function apiGet<T>(path: string): Promise<T> {
  const r = await fetch(`${API_BASE_URL}${path}`);
  if (!r.ok) throw new Error(`GET ${path} failed: ${r.status}`);
  return (await r.json()) as T;
}

export async function apiPost<T>(path: string, body: unknown): Promise<T> {
  const r = await fetch(`${API_BASE_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!r.ok) {
    let details: any = null;
    try {
      details = await r.json();
    } catch {
      // ignore
    }
    const msg = details?.message ? `: ${details.message}` : '';
    throw new Error(`POST ${path} failed: ${r.status}${msg}`);
  }
  return (await r.json()) as T;
}


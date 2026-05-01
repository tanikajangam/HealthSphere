const defaultBaseUrl = '';

export const API_BASE_URL: string = (import.meta as any).env?.VITE_API_BASE_URL || defaultBaseUrl;

export async function apiGet<T>(path: string): Promise<T> {
  const safePath = path.startsWith('/') ? path : `/${path}`;
  
  const r = await fetch(`${API_BASE_URL}${safePath}`);
  if (!r.ok) throw new Error(`GET ${safePath} failed: ${r.status}`);
  return (await r.json()) as T;
}

export async function apiPost<T>(path: string, body: unknown): Promise<T> {
  const safePath = path.startsWith('/') ? path : `/${path}`;
  
  const r = await fetch(`${API_BASE_URL}${safePath}`, {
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
    throw new Error(`POST ${safePath} failed: ${r.status}${msg}`);
  }
  return (await r.json()) as T;
}
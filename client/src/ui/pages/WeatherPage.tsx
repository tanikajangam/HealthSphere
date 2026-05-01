import { useEffect, useState } from 'react';
import { apiGet } from '../lib/api';

type RecommendationsToday = {
  inputs: { city: string; muscle: string; difficulty: string };
  weather: { tempF: number; humidity: number; description: string; outdoorOk: boolean; suggestion: string };
};

export function WeatherPage() {
  const [city, setCity] = useState('College Park');
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [data, setData] = useState<RecommendationsToday | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setErr(null);
    apiGet<RecommendationsToday>(`/api/recommendations/today?city=${encodeURIComponent(city)}&muscle=chest&difficulty=beginner`)
      .then((d) => {
        if (!cancelled) setData(d);
      })
      .catch((e) => {
        if (!cancelled) setErr(e instanceof Error ? e.message : String(e));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [city]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Weather insights</h1>
          <p className="text-sm text-zinc-400">Use weather context to decide indoor vs outdoor activity.</p>
        </div>
        <label className="text-xs text-zinc-400">
          City
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-white/20"
          />
        </label>
      </div>

      {err ? (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-200">{err}</div>
      ) : null}

      <div className="rounded-xl border border-white/10 bg-white/5 p-4">
        <div className="text-xs text-zinc-400">Current conditions</div>
        <div className="mt-2 text-lg font-medium">
          {loading ? 'Loading…' : `${data?.weather?.tempF ?? '—'}°F`}
        </div>
        <div className="mt-1 text-sm text-zinc-300">{data?.weather?.description ?? '—'}</div>
        <div className="mt-4 rounded-lg border border-white/10 bg-black/20 p-3 text-sm text-zinc-200">
          {data?.weather?.suggestion ?? '—'}
        </div>
      </div>
    </div>
  );
}


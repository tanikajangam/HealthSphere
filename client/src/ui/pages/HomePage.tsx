import { useEffect, useMemo, useState } from 'react';
import { Line } from 'react-chartjs-2';
import {
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip,
} from 'chart.js';
import { apiGet } from '../lib/api';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

type RecommendationsToday = {
  inputs: { city: string; muscle: string; difficulty: string };
  weather: { tempF: number; humidity: number; description: string; outdoorOk: boolean; suggestion: string };
  workout: null | { name: string; muscle: string; difficulty: string; instructions: string };
  quote: null | { text: string; author: string };
};

function isoDate(d: Date) {
  return d.toISOString().slice(0, 10);
}

export function HomePage() {
  const [city, setCity] = useState('College Park');
  const [muscle, setMuscle] = useState('chest');
  const [difficulty, setDifficulty] = useState('beginner');
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [data, setData] = useState<RecommendationsToday | null>(null);

  const weekLabels = useMemo(() => {
    const now = new Date();
    const days = Array.from({ length: 7 }, (_, i) => new Date(now.getTime() - (6 - i) * 86400000));
    return days.map((d) => isoDate(d).slice(5));
  }, []);

  const chartData = useMemo(() => {
    // Simple “weekly consistency” placeholder (can be replaced by real aggregation later)
    const points = [1, 0, 1, 1, 0, 1, 1];
    return {
      labels: weekLabels,
      datasets: [
        {
          label: 'Routine consistency',
          data: points,
          borderColor: 'rgba(34,197,94,0.9)',
          backgroundColor: 'rgba(34,197,94,0.2)',
          tension: 0.25,
        },
      ],
    };
  }, [weekLabels]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setErr(null);
    apiGet<RecommendationsToday>(
      `/api/recommendations/today?city=${encodeURIComponent(city)}&muscle=${encodeURIComponent(muscle)}&difficulty=${encodeURIComponent(difficulty)}`,
    )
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
  }, [city, muscle, difficulty]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Today’s dashboard</h1>
          <p className="text-sm text-zinc-400">
            Personalized recommendations + quick insights across fitness, nutrition, weather, and mindset.
          </p>
        </div>

        <div className="grid w-full grid-cols-1 gap-2 md:w-auto md:grid-cols-3">
          <label className="text-xs text-zinc-400">
            City
            <input
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-white/20"
            />
          </label>
          <label className="text-xs text-zinc-400">
            Muscle
            <input
              value={muscle}
              onChange={(e) => setMuscle(e.target.value)}
              className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-white/20"
            />
          </label>
          <label className="text-xs text-zinc-400">
            Difficulty
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-white/20"
            >
              <option value="beginner">beginner</option>
              <option value="intermediate">intermediate</option>
              <option value="expert">expert</option>
            </select>
          </label>
        </div>
      </div>

      {err ? (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-200">{err}</div>
      ) : null}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-white/5 p-4">
          <div className="text-xs text-zinc-400">Weather</div>
          <div className="mt-2 text-lg font-medium">{loading ? 'Loading…' : `${data?.weather?.tempF ?? '—'}°F`}</div>
          <div className="mt-1 text-sm text-zinc-300">{data?.weather?.description ?? '—'}</div>
          <div className="mt-3 text-xs text-zinc-400">{data?.weather?.suggestion ?? '—'}</div>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/5 p-4">
          <div className="text-xs text-zinc-400">Workout recommendation</div>
          <div className="mt-2 text-lg font-medium">{loading ? 'Loading…' : data?.workout?.name ?? '—'}</div>
          <div className="mt-1 text-sm text-zinc-300">
            {data?.workout ? `${data.workout.muscle} • ${data.workout.difficulty}` : '—'}
          </div>
          <div className="mt-3 line-clamp-3 text-xs text-zinc-400">{data?.workout?.instructions ?? '—'}</div>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/5 p-4">
          <div className="text-xs text-zinc-400">Daily quote</div>
          <div className="mt-2 text-sm text-zinc-200">{loading ? 'Loading…' : data?.quote?.text ?? '—'}</div>
          <div className="mt-2 text-xs text-zinc-400">{data?.quote?.author ? `— ${data.quote.author}` : ''}</div>
        </div>
      </div>

      <div className="rounded-xl border border-white/10 bg-white/5 p-4">
        <div className="mb-3 flex items-end justify-between gap-4">
          <div>
            <div className="text-xs text-zinc-400">Weekly</div>
            <div className="text-base font-medium">Consistency trend</div>
          </div>
          <div className="text-xs text-zinc-500">Placeholder chart (wire to DB aggregation next)</div>
        </div>
        <Line
          data={chartData}
          options={{
            responsive: true,
            plugins: { legend: { display: false } },
            scales: {
              y: { ticks: { callback: (v) => String(v) }, suggestedMin: 0, suggestedMax: 1 },
            },
          }}
        />
      </div>
    </div>
  );
}


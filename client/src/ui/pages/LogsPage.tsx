import { useEffect, useState } from 'react';
import { apiGet } from '../lib/api';

type DailyLogsResponse = {
  date: string;
  nutritionLogs: Array<{
    id: string | number;
    food_text: string;
    calories: number;
    protein_g: number;
    carbs_g: number;
    fat_g: number;
    created_at?: string;
  }>;
  workoutLogs: Array<{
    id: string | number;
    exercise_name: string;
    muscle: string;
    difficulty: string | null;
    created_at?: string;
  }>;
  checkins: Array<{
    id: string | number;
    mood: string | null;
    reflection: string | null;
    created_at?: string;
  }>;
};

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

export function LogsPage() {
  const [date, setDate] = useState(todayIso());
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [data, setData] = useState<DailyLogsResponse | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setErr(null);
    apiGet<DailyLogsResponse>(`/api/logs/daily?date=${encodeURIComponent(date)}`)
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
  }, [date]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Daily logs</h1>
          <p className="text-sm text-zinc-400">
            View what you’ve saved to Supabase for a given day (fetches <span className="text-zinc-200">GET /api/logs/daily</span>).
          </p>
        </div>
        <label className="text-xs text-zinc-400">
          Date
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-white/20"
          />
        </label>
      </div>

      {err ? (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-200">{err}</div>
      ) : null}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-white/5 p-4">
          <div className="text-sm font-medium">Nutrition</div>
          <div className="mt-3 space-y-2 text-sm text-zinc-200">
            {loading ? (
              <div className="text-zinc-400">Loading…</div>
            ) : data?.nutritionLogs?.length ? (
              data.nutritionLogs.map((n) => (
                <div key={n.id} className="rounded-lg border border-white/10 bg-black/20 p-3">
                  <div className="text-xs text-zinc-400">{n.food_text}</div>
                  <div className="mt-1 text-sm">{Math.round(n.calories)} kcal</div>
                  <div className="mt-1 text-xs text-zinc-500">
                    P {n.protein_g.toFixed(1)}g • C {n.carbs_g.toFixed(1)}g • F {n.fat_g.toFixed(1)}g
                  </div>
                </div>
              ))
            ) : (
              <div className="text-zinc-400">No nutrition logs yet.</div>
            )}
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/5 p-4">
          <div className="text-sm font-medium">Workouts</div>
          <div className="mt-3 space-y-2 text-sm text-zinc-200">
            {loading ? (
              <div className="text-zinc-400">Loading…</div>
            ) : data?.workoutLogs?.length ? (
              data.workoutLogs.map((w) => (
                <div key={w.id} className="rounded-lg border border-white/10 bg-black/20 p-3">
                  <div className="text-sm">{w.exercise_name}</div>
                  <div className="mt-1 text-xs text-zinc-500">
                    {w.muscle} {w.difficulty ? `• ${w.difficulty}` : ''}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-zinc-400">No workout logs yet.</div>
            )}
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/5 p-4">
          <div className="text-sm font-medium">Check-in</div>
          <div className="mt-3 space-y-2 text-sm text-zinc-200">
            {loading ? (
              <div className="text-zinc-400">Loading…</div>
            ) : data?.checkins?.length ? (
              data.checkins.map((c) => (
                <div key={c.id} className="rounded-lg border border-white/10 bg-black/20 p-3">
                  <div className="text-xs text-zinc-400">{c.mood ? `Mood: ${c.mood}` : 'Mood: —'}</div>
                  <div className="mt-2 text-xs text-zinc-300">{c.reflection ?? 'No reflection saved.'}</div>
                </div>
              ))
            ) : (
              <div className="text-zinc-400">No check-in saved yet.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}


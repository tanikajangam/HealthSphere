import { useMemo, useState } from 'react';
import { apiPost } from '../lib/api';

type SavedNutrition = {
  saved: {
    id: string | number;
    date: string;
    food_text: string;
    calories: number;
    protein_g: number;
    carbs_g: number;
    fat_g: number;
  };
};

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

export function NutritionPage() {
  const [date, setDate] = useState(todayIso());
  const [foodText, setFoodText] = useState('1 cup rice');
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [saved, setSaved] = useState<SavedNutrition['saved'] | null>(null);

  const macros = useMemo(() => {
    if (!saved) return null;
    return [
      { label: 'Calories', value: `${Math.round(saved.calories)} kcal` },
      { label: 'Protein', value: `${saved.protein_g.toFixed(1)} g` },
      { label: 'Carbs', value: `${saved.carbs_g.toFixed(1)} g` },
      { label: 'Fat', value: `${saved.fat_g.toFixed(1)} g` },
    ];
  }, [saved]);

  async function onAnalyze() {
    setLoading(true);
    setErr(null);
    setSaved(null);
    try {
      const r = await apiPost<SavedNutrition>('/api/logs/nutrition', { date, foodText });
      setSaved(r.saved);
    } catch (e) {
      setErr(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Nutrition</h1>
        <p className="text-sm text-zinc-400">Analyze a food entry and save it to your daily log.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <label className="text-xs text-zinc-400">
          Date
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-white/20"
          />
        </label>
        <label className="text-xs text-zinc-400 md:col-span-2">
          Food text (Edamam)
          <input
            value={foodText}
            onChange={(e) => setFoodText(e.target.value)}
            className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-white/20"
          />
        </label>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onAnalyze}
          disabled={loading}
          className="rounded-md bg-emerald-500 px-4 py-2 text-sm font-medium text-emerald-950 hover:bg-emerald-400 disabled:opacity-60"
        >
          {loading ? 'Analyzing…' : 'Analyze + Save'}
        </button>
        <div className="text-xs text-zinc-500">
          This triggers a real fetch to the backend: <span className="text-zinc-300">POST /api/logs/nutrition</span>
        </div>
      </div>

      {err ? (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-200">{err}</div>
      ) : null}

      {saved ? (
        <div className="rounded-xl border border-white/10 bg-white/5 p-4">
          <div className="text-sm font-medium">Saved nutrition log</div>
          <div className="mt-1 text-xs text-zinc-500">{saved.food_text}</div>
          <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
            {macros?.map((m) => (
              <div key={m.label} className="rounded-lg border border-white/10 bg-black/20 p-3">
                <div className="text-xs text-zinc-400">{m.label}</div>
                <div className="mt-1 text-sm font-medium text-white">{m.value}</div>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}


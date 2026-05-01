import { useMemo, useState } from 'react';
import { apiGet, apiPost } from '../lib/api';

type Exercise = {
  name: string;
  type?: string;
  muscle: string;
  difficulty: string;
  instructions: string;
  equipment?: string;
};

type ExercisesResponse = Exercise[];

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

export function FitnessPage() {
  const [date, setDate] = useState(todayIso());
  const [muscle, setMuscle] = useState('chest');
  const [difficulty, setDifficulty] = useState('beginner');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [items, setItems] = useState<Exercise[]>([]);
  const [selected, setSelected] = useState<Exercise | null>(null);

  const canSave = useMemo(() => Boolean(selected), [selected]);

  async function onSearch() {
    setLoading(true);
    setErr(null);
    setItems([]);
    setSelected(null);
    try {
      const r = await apiGet<ExercisesResponse>(
        `/api/recommendations/today?city=${encodeURIComponent('College Park')}&muscle=${encodeURIComponent(muscle)}&difficulty=${encodeURIComponent(difficulty)}`,
      );
      // endpoint returns aggregated object; we only want workout suggestion here.
      const workout = (r as any)?.workout?.raw;
      const list: Exercise[] = workout ? [workout] : [];
      setItems(list);
      setSelected(list[0] ?? null);
    } catch (e) {
      setErr(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  }

  async function onSaveWorkout() {
    if (!selected) return;
    setSaving(true);
    setErr(null);
    try {
      await apiPost('/api/logs/workout', {
        date,
        muscle: selected.muscle ?? muscle,
        difficulty: selected.difficulty ?? difficulty,
        exerciseName: selected.name,
        equipment: selected.equipment ?? '',
        notes: '',
        rawApiJson: selected,
      });
    } catch (e) {
      setErr(e instanceof Error ? e.message : String(e));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Fitness</h1>
        <p className="text-sm text-zinc-400">Get a workout suggestion and optionally save it to Supabase.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        <label className="text-xs text-zinc-400">
          Date
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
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
        <div className="flex items-end">
          <button
            onClick={onSearch}
            disabled={loading}
            className="w-full rounded-md bg-white/10 px-4 py-2 text-sm font-medium text-white hover:bg-white/15 disabled:opacity-60"
          >
            {loading ? 'Searching…' : 'Get recommendation'}
          </button>
        </div>
      </div>

      {err ? (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-200">{err}</div>
      ) : null}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-white/5 p-4 md:col-span-2">
          <div className="text-xs text-zinc-400">Recommendation</div>
          {selected ? (
            <div className="mt-2 space-y-2">
              <div className="text-lg font-medium">{selected.name}</div>
              <div className="text-sm text-zinc-300">
                {selected.muscle} • {selected.difficulty}
              </div>
              <div className="text-xs text-zinc-400">{selected.instructions}</div>
            </div>
          ) : (
            <div className="mt-2 text-sm text-zinc-400">Search to get a suggestion.</div>
          )}
        </div>

        <div className="rounded-xl border border-white/10 bg-white/5 p-4">
          <div className="text-xs text-zinc-400">Save to log</div>
          <button
            onClick={onSaveWorkout}
            disabled={!canSave || saving}
            className="mt-3 w-full rounded-md bg-emerald-500 px-4 py-2 text-sm font-medium text-emerald-950 hover:bg-emerald-400 disabled:opacity-60"
          >
            {saving ? 'Saving…' : 'Save workout'}
          </button>
          <div className="mt-3 text-xs text-zinc-500">
            This triggers a real fetch: <span className="text-zinc-300">POST /api/logs/workout</span>
          </div>
        </div>
      </div>

      {items.length ? null : (
        <div className="text-xs text-zinc-500">
          Note: this page reuses the aggregated backend endpoint for simplicity.
        </div>
      )}
    </div>
  );
}


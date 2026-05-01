import { useEffect, useState } from 'react';
import { apiGet, apiPost } from '../lib/api';

type Quote = { text: string; author: string };
type RecommendationsToday = { quote: Quote | null };

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

export function WellnessPage() {
  const [date, setDate] = useState(todayIso());
  const [mood, setMood] = useState('');
  const [reflection, setReflection] = useState('');
  const [quote, setQuote] = useState<Quote | null>(null);
  const [loadingQuote, setLoadingQuote] = useState(false);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoadingQuote(true);
    apiGet<RecommendationsToday>('/api/recommendations/today?city=College%20Park&muscle=chest&difficulty=beginner')
      .then((d) => {
        if (!cancelled) setQuote(d.quote);
      })
      .catch((e) => {
        if (!cancelled) setErr(e instanceof Error ? e.message : String(e));
      })
      .finally(() => {
        if (!cancelled) setLoadingQuote(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function onSave() {
    setSaving(true);
    setErr(null);
    try {
      await apiPost('/api/checkins', { date, mood, reflection });
      setMood('');
      setReflection('');
    } catch (e) {
      setErr(e instanceof Error ? e.message : String(e));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Wellness</h1>
        <p className="text-sm text-zinc-400">A daily quote + a quick reflection check-in.</p>
      </div>

      {err ? (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-200">{err}</div>
      ) : null}

      <div className="rounded-xl border border-white/10 bg-white/5 p-4">
        <div className="text-xs text-zinc-400">Quote of the day</div>
        <div className="mt-2 text-sm text-zinc-200">
          {loadingQuote ? 'Loading…' : quote?.text ?? '—'}
        </div>
        <div className="mt-2 text-xs text-zinc-500">{quote?.author ? `— ${quote.author}` : ''}</div>
      </div>

      <div className="rounded-xl border border-white/10 bg-white/5 p-4">
        <div className="mb-3 text-sm font-medium">Reflection</div>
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
          <label className="text-xs text-zinc-400">
            Mood (optional)
            <input
              value={mood}
              onChange={(e) => setMood(e.target.value)}
              className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-white/20"
              placeholder="focused, tired, energized…"
            />
          </label>
          <div className="flex items-end">
            <button
              onClick={onSave}
              disabled={saving}
              className="w-full rounded-md bg-emerald-500 px-4 py-2 text-sm font-medium text-emerald-950 hover:bg-emerald-400 disabled:opacity-60"
            >
              {saving ? 'Saving…' : 'Save check-in'}
            </button>
          </div>
        </div>
        <label className="mt-4 block text-xs text-zinc-400">
          Reflection (optional)
          <textarea
            value={reflection}
            onChange={(e) => setReflection(e.target.value)}
            className="mt-1 h-28 w-full resize-none rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-white/20"
            placeholder="What went well today? What’s one small improvement for tomorrow?"
          />
        </label>
        <div className="mt-3 text-xs text-zinc-500">
          This triggers a real fetch: <span className="text-zinc-300">POST /api/checkins</span>
        </div>
      </div>
    </div>
  );
}


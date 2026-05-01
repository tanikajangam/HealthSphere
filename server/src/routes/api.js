import express from 'express';
import { z } from 'zod';

import { getSupabase } from '../supabase.js';
import { getEnv } from '../env.js';

export const apiRouter = express.Router();

function requireEnv(value, name) {
  if (!value) {
    const err = new Error(`${name} is not configured`);
    err.statusCode = 500;
    throw err;
  }
  return value;
}

apiRouter.get('/logs/daily', async (req, res) => {
  const schema = z.object({ date: z.string().min(10) });
  const parsed = schema.safeParse(req.query);
  if (!parsed.success) return res.status(400).json({ message: 'Invalid query', issues: parsed.error.issues });

  const { date } = parsed.data;
  const supabase = getSupabase();

  const [nutrition, workouts, checkins] = await Promise.all([
    supabase.from('daily_nutrition_logs').select('*').eq('date', date).order('created_at', { ascending: false }),
    supabase.from('workout_logs').select('*').eq('date', date).order('created_at', { ascending: false }),
    supabase.from('daily_checkins').select('*').eq('date', date).order('created_at', { ascending: false }),
  ]);

  const errors = [nutrition.error, workouts.error, checkins.error].filter(Boolean);
  if (errors.length) return res.status(500).json({ message: 'Database error', errors });

  return res.json({
    date,
    nutritionLogs: nutrition.data ?? [],
    workoutLogs: workouts.data ?? [],
    checkins: checkins.data ?? [],
  });
});
apiRouter.post('/logs/nutrition', async (req, res) => {
  const schema = z.object({
    date: z.string().min(10),
    foodText: z.string().min(2).max(200),
  });

  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: 'Invalid body', issues: parsed.error.issues });
  }

  const env = getEnv();
  const appId = requireEnv(env.EDAMAM_APP_ID, 'EDAMAM_APP_ID');
  const appKey = requireEnv(env.EDAMAM_APP_KEY, 'EDAMAM_APP_KEY');

  const { date, foodText } = parsed.data;

  const url = new URL('https://api.edamam.com/api/nutrition-data');
  url.searchParams.set('app_id', appId);
  url.searchParams.set('app_key', appKey);
  url.searchParams.set('nutrition-type', 'cooking');
  url.searchParams.set('ingr', foodText);

  const r = await fetch(url);
  if (!r.ok) {
    return res.status(502).json({ message: 'Edamam request failed', status: r.status });
  }

  const json = await r.json();
  console.log(JSON.stringify(json, null, 2));

  const parsedIngredient = json?.ingredients?.flatMap(i => i?.parsed ?? [])?.[0];
  const nutrients = parsedIngredient?.nutrients ?? json?.totalNutrients ?? {};

  const calories = Number(json?.calories ?? nutrients?.ENERC_KCAL?.quantity ?? 0);
  const protein = Number(nutrients?.PROCNT?.quantity ?? 0);
  const carbs = Number(nutrients?.CHOCDF?.quantity ?? 0);
  const fat = Number(nutrients?.FAT?.quantity ?? 0);

  const supabase = getSupabase();
  const { data, error } = await supabase
    .from('daily_nutrition_logs')
    .insert({
      date,
      food_text: foodText,
      calories,
      protein_g: protein,
      carbs_g: carbs,
      fat_g: fat,
      raw_api_json: json,
    })
    .select('*')
    .single();

  if (error) {
    return res.status(500).json({ message: 'Insert failed', error });
  }

  return res.json({ saved: data });
});

apiRouter.post('/logs/workout', async (req, res) => {
  const schema = z.object({
    date: z.string().min(10),
    muscle: z.string().min(2).max(40),
    difficulty: z.string().min(2).max(20).optional(),
    exerciseName: z.string().min(2).max(120),
    equipment: z.string().max(200).optional(),
    notes: z.string().max(400).optional(),
    rawApiJson: z.unknown().optional(),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ message: 'Invalid body', issues: parsed.error.issues });

  const supabase = getSupabase();
  const { data, error } = await supabase
    .from('workout_logs')
    .insert({
      date: parsed.data.date,
      muscle: parsed.data.muscle,
      difficulty: parsed.data.difficulty ?? null,
      exercise_name: parsed.data.exerciseName,
      equipment: parsed.data.equipment ?? null,
      notes: parsed.data.notes ?? null,
      raw_api_json: parsed.data.rawApiJson ?? null,
    })
    .select('*')
    .single();

  if (error) return res.status(500).json({ message: 'Insert failed', error });
  return res.json({ saved: data });
});

apiRouter.post('/checkins', async (req, res) => {
  const schema = z.object({
    date: z.string().min(10),
    mood: z.string().max(40).optional(),
    reflection: z.string().max(800).optional(),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ message: 'Invalid body', issues: parsed.error.issues });

  const supabase = getSupabase();
  const { data, error } = await supabase
    .from('daily_checkins')
    .upsert(
      {
        date: parsed.data.date,
        mood: parsed.data.mood ?? null,
        reflection: parsed.data.reflection ?? null,
      },
      { onConflict: 'date' },
    )
    .select('*')
    .single();

  if (error) return res.status(500).json({ message: 'Upsert failed', error });
  return res.json({ saved: data });
});


apiRouter.get('/logs/trend', async (req, res) => {
  const schema = z.object({
    start: z.string().min(10),
    end: z.string().min(10),
  });
  
  const parsed = schema.safeParse(req.query);
  if (!parsed.success) return res.status(400).json({ message: 'Invalid query', issues: parsed.error.issues });

  const supabase = getSupabase();
  
  // Query Supabase for workouts within the start and end dates
  const { data, error } = await supabase
    .from('workout_logs')
    .select('date')
    .gte('date', parsed.data.start)
    .lte('date', parsed.data.end);

  if (error) return res.status(500).json({ message: 'Database error', error });

  // Deduplicate dates so we just have a flat array of 'active' days
  const activeDates = [...new Set(data.map(log => log.date))];

  return res.json({ dates: activeDates });
});

apiRouter.get('/recommendations/today', async (req, res) => {
  const schema = z.object({
    city: z.string().min(2).max(80).default('College Park'),
    muscle: z.string().min(2).max(40).default('chest'),
    difficulty: z.string().min(2).max(20).default('beginner'),
  });
  const parsed = schema.safeParse(req.query);
  if (!parsed.success) return res.status(400).json({ message: 'Invalid query', issues: parsed.error.issues });

  const env = getEnv();
  const openWeatherKey = requireEnv(env.OPENWEATHER_API_KEY, 'OPENWEATHER_API_KEY');
  const ninjasKey = requireEnv(env.API_NINJAS_KEY, 'API_NINJAS_KEY');

  const { city, muscle, difficulty } = parsed.data;

  const weatherUrl = new URL('https://api.openweathermap.org/data/2.5/weather');
  weatherUrl.searchParams.set('q', city);
  weatherUrl.searchParams.set('appid', openWeatherKey);
  weatherUrl.searchParams.set('units', 'imperial');

  const exerciseUrl = new URL('https://api.api-ninjas.com/v1/exercises');
  exerciseUrl.searchParams.set('muscle', muscle);
  if (difficulty) exerciseUrl.searchParams.set('difficulty', difficulty);

  const quoteUrl = new URL('https://zenquotes.io/api/today');

  const [weatherRes, exerciseRes, quoteRes] = await Promise.all([
    fetch(weatherUrl),
    fetch(exerciseUrl, { headers: { 'X-Api-Key': ninjasKey } }),
    fetch(quoteUrl),
  ]);

  if (!weatherRes.ok) return res.status(502).json({ message: 'Weather request failed', status: weatherRes.status });
  if (!exerciseRes.ok) return res.status(502).json({ message: 'Exercises request failed', status: exerciseRes.status });
  if (!quoteRes.ok) return res.status(502).json({ message: 'Quotes request failed', status: quoteRes.status });

  const weather = await weatherRes.json();
  const exercises = await exerciseRes.json();
  const quotes = await quoteRes.json();

  const tempF = Number(weather?.main?.temp ?? 0);
  const description = String(weather?.weather?.[0]?.description ?? '');
  const humidity = Number(weather?.main?.humidity ?? 0);
  const isRainy = /rain|storm|snow/i.test(description);
  const outdoorOk = !isRainy && tempF >= 45 && tempF <= 92;

  const topExercise = Array.isArray(exercises) ? exercises[0] : null;
  const quote = Array.isArray(quotes) ? quotes[0] : null;

  return res.json({
    inputs: { city, muscle, difficulty },
    weather: {
      tempF,
      humidity,
      description,
      outdoorOk,
      suggestion: outdoorOk ? 'Outdoors is feasible today—consider a walk/run or outdoor workout.' : 'Indoors is recommended today.',
    },
    workout: topExercise
      ? {
          name: topExercise.name,
          muscle: topExercise.muscle,
          difficulty: topExercise.difficulty,
          instructions: topExercise.instructions,
          equipment: topExercise.equipment ?? topExercise.equipments ?? [],
          raw: topExercise,
        }
      : null,
    quote: quote ? { text: quote.q, author: quote.a, raw: quote } : null,
  });
});


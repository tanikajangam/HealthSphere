import { getSupabase } from '../src/supabase.js';

async function main() {
  const supabase = getSupabase();
  const today = new Date().toISOString().slice(0, 10);

  await supabase.from('daily_checkins').upsert({ date: today, mood: 'focused', reflection: 'Seed check-in.' }, { onConflict: 'date' });
  await supabase.from('workout_logs').insert({ date: today, muscle: 'chest', difficulty: 'beginner', exercise_name: 'Pushups', equipment: '', notes: 'Seed workout.' });
  await supabase.from('daily_nutrition_logs').insert({ date: today, food_text: '1 cup rice', calories: 702, protein_g: 12.9, carbs_g: 154.6, fat_g: 1.1 });

  // eslint-disable-next-line no-console
  console.log('Seed complete.');
}

main().catch((e) => {
  // eslint-disable-next-line no-console
  console.error(e);
  process.exit(1);
});


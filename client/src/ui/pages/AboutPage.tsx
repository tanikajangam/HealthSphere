export function AboutPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">About HealthSphere</h1>
      <p className="text-sm text-zinc-300">
        HealthSphere is a holistic dashboard designed for students who want a single place to stay consistent across
        fitness, nutrition, weather-aware activity decisions, and daily mindset.
      </p>
      <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-zinc-300">
        <div className="font-medium text-white">How it works</div>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Workout ideas from API Ninjas Exercises.</li>
          <li>Weather insight from OpenWeather to guide indoor/outdoor choices.</li>
          <li>Nutrition breakdown from Edamam based on your food text.</li>
          <li>Daily quote from ZenQuotes to support consistency.</li>
          <li>Logs stored in Supabase for day-by-day tracking.</li>
        </ul>
      </div>
    </div>
  );
}


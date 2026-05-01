import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AboutPage } from './pages/AboutPage';
import { FitnessPage } from './pages/FitnessPage';
import { HomePage } from './pages/HomePage';
import { LogsPage } from './pages/LogsPage';
import { NutritionPage } from './pages/NutritionPage';
import { WeatherPage } from './pages/WeatherPage';
import { WellnessPage } from './pages/WellnessPage';
import { AppShell } from './shell/AppShell';

export function App() {
  return (
    <BrowserRouter>
      <AppShell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/logs" element={<LogsPage />} />
          <Route path="/nutrition" element={<NutritionPage />} />
          <Route path="/fitness" element={<FitnessPage />} />
          <Route path="/weather" element={<WeatherPage />} />
          <Route path="/wellness" element={<WellnessPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppShell>
    </BrowserRouter>
  );
}


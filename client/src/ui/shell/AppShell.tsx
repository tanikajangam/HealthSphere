import { NavLink } from 'react-router-dom';

const nav = [
  { to: '/', label: 'Dashboard' },
  { to: '/logs', label: 'Logs' },
  { to: '/nutrition', label: 'Nutrition' },
  { to: '/fitness', label: 'Fitness' },
  { to: '/weather', label: 'Weather' },
  { to: '/wellness', label: 'Wellness' },
  { to: '/about', label: 'About' },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-zinc-950 text-zinc-50">
      <header className="sticky top-0 z-10 border-b border-white/10 bg-zinc-950/80 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-4 py-3">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-semibold tracking-tight">HealthSphere</span>
            <span className="text-xs text-zinc-400">Holistic health dashboard</span>
          </div>
          <nav className="hidden flex-wrap items-center gap-1 md:flex">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  [
                    'rounded-md px-3 py-1.5 text-sm transition',
                    isActive ? 'bg-white/10 text-white' : 'text-zinc-300 hover:bg-white/5 hover:text-white',
                  ].join(' ')
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 py-8">{children}</main>
      <footer className="mx-auto w-full max-w-6xl px-4 pb-10 text-xs text-zinc-500">
        Built for desktop browsers (Chrome, Safari, Firefox, Edge).
      </footer>
    </div>
  );
}


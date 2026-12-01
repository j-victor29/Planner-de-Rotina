import { useMemo } from 'react';
import { RouterProvider } from 'react-router-dom';
import { chooseDataSource } from './dataSource';
import { ConfigError } from './ConfigError';
import { AppProviders } from './providers/AppProviders';
import { createAppRouter } from './router';
import { createServices, type AppServices } from '@/services';

type Startup = { ok: true; services: AppServices } | { ok: false; error: string };

function start(): Startup {
  const choice = chooseDataSource({ VITE_DATA_SOURCE: import.meta.env.VITE_DATA_SOURCE, PROD: import.meta.env.PROD });
  if (!choice.ok) return choice;
  try {
    return { ok: true, services: createServices(choice.source) };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : String(error) };
  }
}

export function App() {
  const startup = useMemo(() => start(), []);
  const router = useMemo(() => createAppRouter(), []);
  if (!startup.ok) return <ConfigError message={startup.error} />;
  return (
    <AppProviders services={startup.services}>
      <RouterProvider router={router} />
    </AppProviders>
  );
}

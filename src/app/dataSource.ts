import type { DataSource } from '@/services';

export interface DataSourceEnv {
  VITE_DATA_SOURCE?: string;
  /** true no build de produção (import.meta.env.PROD). */
  PROD: boolean;
}

export type DataSourceChoice = { ok: true; source: DataSource } | { ok: false; error: string };

export const MISSING_DATA_SOURCE =
  'O site foi publicado sem a configuração do Firebase. Cadastre VITE_DATA_SOURCE=firebase e as variáveis VITE_FIREBASE_* na hospedagem e publique de novo.';

/**
 * Escolhe a fonte de dados pela variável VITE_DATA_SOURCE.
 * Em desenvolvimento, sem a variável, usa o mock. Em produção não cai no mock
 * sem aviso: foi isso que fez o login com Google entrar numa conta de exemplo no site publicado.
 */
export function chooseDataSource(env: DataSourceEnv): DataSourceChoice {
  const value = env.VITE_DATA_SOURCE?.trim();
  if (value === 'firebase' || value === 'mock') return { ok: true, source: value };
  if (env.PROD) return { ok: false, error: MISSING_DATA_SOURCE };
  return { ok: true, source: 'mock' };
}

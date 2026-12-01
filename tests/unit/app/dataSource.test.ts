import { describe, expect, it } from 'vitest';
import { chooseDataSource, MISSING_DATA_SOURCE } from '@/app/dataSource';

describe('chooseDataSource', () => {
  it('usa a fonte informada', () => {
    expect(chooseDataSource({ VITE_DATA_SOURCE: 'firebase', PROD: true })).toEqual({ ok: true, source: 'firebase' });
    expect(chooseDataSource({ VITE_DATA_SOURCE: ' mock ', PROD: true })).toEqual({ ok: true, source: 'mock' });
  });

  it('em desenvolvimento, sem a variável, usa o mock', () => {
    expect(chooseDataSource({ PROD: false })).toEqual({ ok: true, source: 'mock' });
  });

  it('em produção, sem a variável, não cai no mock sem aviso', () => {
    expect(chooseDataSource({ PROD: true })).toEqual({ ok: false, error: MISSING_DATA_SOURCE });
    expect(chooseDataSource({ VITE_DATA_SOURCE: 'firbase', PROD: true })).toEqual({ ok: false, error: MISSING_DATA_SOURCE });
  });
});

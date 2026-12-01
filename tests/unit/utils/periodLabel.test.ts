import { describe, expect, it } from 'vitest';
import { PERIOD_LABEL } from '@/utils/format';

describe('PERIOD_LABEL', () => {
  it('a opção sem período fixo aparece como "Sem preferência"', () => {
    expect(PERIOD_LABEL.qualquer).toBe('Sem preferência');
  });
});

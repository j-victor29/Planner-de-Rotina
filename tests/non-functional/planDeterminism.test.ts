
import { describe, expect, it } from 'vitest';
import { generatePlan } from '@/domain';
import { planInput, task, SETTINGS } from '../helpers/fixtures';

// RNF06 — o planejamento deve produzir o mesmo resultado
// em 100 execuções com os mesmos dados de entrada.
describe('determinismo do planejamento (RNF06)', () => {
  it('gera resultados idênticos em 100 execuções', () => {
    const input = planInput({
      settings: { ...SETTINGS, dailyLimitMinutes: 480 },
      tasks: [
        task({
          id: 'tarefa-01',
          title: 'Estudar programação',
          durationMinutes: 120,
          deadline: '2026-11-30',
          priority: 'alta',
        }),
        task({
          id: 'tarefa-02',
          title: 'Estudar banco de dados',
          durationMinutes: 90,
          deadline: '2026-11-28',
          priority: 'media',
        }),
        task({
          id: 'tarefa-03',
          title: 'Revisar conteúdo',
          durationMinutes: 60,
          deadline: '2026-11-29',
          priority: 'baixa',
        }),
      ],
    });

    const primeiroResultado = generatePlan(input);

    for (let i = 0; i < 99; i++) {
      const resultado = generatePlan(input);

      expect(resultado).toEqual(primeiroResultado);
    }
  });
});

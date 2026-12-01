import { describe, expect, it } from 'vitest';
import { CLOCK_MESSAGES, DURATION_MESSAGES, durationInputText, maskClock, maskDuration, parseClock, parseDuration } from '@/domain';

describe('parseClock', () => {
  it.each([
    ['19:00', 1140], // RN17: horário válido
    ['19:30', 1170],
    ['1930', 1170],
    ['19h30', 1170],
    ['19h', 1140],
    ['7', 420],
    ['730', 450],
    ['00:00', 0],
    ['24:00', 1440],
  ])('"%s" → %i', (text, minutes) => {
    expect(parseClock(text)).toEqual({ ok: true, minutes });
  });

  it.each([
    ['', CLOCK_MESSAGES.empty],
    ['19:15', CLOCK_MESSAGES.slot],
    ['19:45', CLOCK_MESSAGES.slot],
    ['25:00', CLOCK_MESSAGES.invalid],
    ['24:30', CLOCK_MESSAGES.invalid],
    ['19:60', CLOCK_MESSAGES.invalid],
    ['abc', CLOCK_MESSAGES.invalid],
  ])('"%s" é rejeitado', (text, error) => {
    expect(parseClock(text)).toEqual({ ok: false, error });
  });
});

describe('parseDuration', () => {
  it.each([
    ['10', 600],
    ['10h', 600],
    ['10:30', 630],
    ['10h30', 630],
    ['10,5', 630],
    ['0:30', 30],
    ['30min', 30],
    [' 2 h 30 ', 150],
  ])('"%s" → %i', (text, minutes) => {
    expect(parseDuration(text)).toEqual({ ok: true, minutes });
  });

  it.each([
    ['', DURATION_MESSAGES.empty],
    ['0', DURATION_MESSAGES.zero],
    ['15min', DURATION_MESSAGES.slot], // RN02: 15 minutos rejeitados
    ['1:15', DURATION_MESSAGES.slot],
    ['20min', DURATION_MESSAGES.slot],
    ['1:75', DURATION_MESSAGES.invalid],
    ['duas horas', DURATION_MESSAGES.invalid],
  ])('"%s" é rejeitado', (text, error) => {
    expect(parseDuration(text)).toEqual({ ok: false, error });
  });
});

describe('maskClock', () => {
  it('coloca os dois-pontos enquanto o usuário digita', () => {
    expect(maskClock('7')).toBe('7');
    expect(maskClock('73')).toBe('73');
    expect(maskClock('730')).toBe('7:30');
    expect(maskClock('1930')).toBe('19:30');
    expect(maskClock('19h30x')).toBe('19:30');
    expect(maskClock('193045')).toBe('19:30');
  });
});
describe('maskDuration (maquininha)', () => {
  it('cada número entra pela direita e empurra os zeros', () => {
    expect(maskDuration('5')).toBe('00h05');
    expect(maskDuration('00h053')).toBe('00h53');
    expect(maskDuration('00h530')).toBe('05h30');
    expect(maskDuration('05h301')).toBe('53h01');
  });

  it('apagar devolve os dígitos para a direita', () => {
    expect(maskDuration('05h3')).toBe('00h53');
    expect(maskDuration('00h0')).toBe('');
  });

  it('aceita só números e no máximo 4 dígitos', () => {
    expect(maskDuration('abc')).toBe('');
    expect(maskDuration('2h30')).toBe('02h30');
    expect(maskDuration('12345')).toBe('12h34');
    expect(maskDuration('99h591')).toBe('99h59');
    expect(maskDuration('0000')).toBe('');
  });

  it('o texto mascarado é lido pela parseDuration (meia em meia hora)', () => {
    expect(parseDuration(maskDuration('500'))).toEqual({ ok: true, minutes: 300 });
    expect(parseDuration(maskDuration('530'))).toEqual({ ok: true, minutes: 330 });
    expect(parseDuration(maskDuration('520'))).toEqual({ ok: false, error: DURATION_MESSAGES.slot });
    expect(parseDuration(maskDuration('5'))).toEqual({ ok: false, error: DURATION_MESSAGES.slot });
  });
});

describe('durationInputText', () => {
  it('converte minutos para o formato do campo', () => {
    expect(durationInputText(150)).toBe('02h30');
    expect(durationInputText(30)).toBe('00h30');
    expect(durationInputText(600)).toBe('10h00');
    expect(durationInputText(99 * 60 + 30)).toBe('99h30');
  });

  it('valores fora do campo ficam vazios', () => {
    expect(durationInputText(0)).toBe('');
    expect(durationInputText(Number.NaN)).toBe('');
    expect(durationInputText(100 * 60)).toBe('');
  });
});

import type { SyntheticEvent } from 'react';
import { TextField } from './TextField';
import { maskDuration } from '@/domain/input';

interface DurationFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  hint?: string;
  placeholder?: string;
}

/** Mantém o cursor no fim: os números sempre entram pela direita, como na maquininha. */
function caretToEnd(event: SyntheticEvent<HTMLInputElement>) {
  const input = event.currentTarget;
  const end = input.value.length;
  if (input.selectionStart !== end || input.selectionEnd !== end) input.setSelectionRange(end, end);
}

/**
 * Duração digitada só com números, no estilo maquininha (até 4 dígitos):
 * "5" → 00h05, "53" → 00h53, "530" → 05h30. A validação aceita meia em meia hora.
 */
export function DurationField({
  label,
  value,
  onChange,
  error,
  hint = 'Digite só números. Ex.: 0530 = 5h30 (de meia em meia hora).',
  placeholder = '00h00',
}: DurationFieldProps) {
  return (
    <TextField
      label={label}
      value={value}
      inputMode="numeric"
      autoComplete="off"
      placeholder={placeholder}
      onChange={(e) => onChange(maskDuration(e.target.value))}
      onFocus={caretToEnd}
      onClick={caretToEnd}
      onKeyUp={caretToEnd}
      error={error}
      hint={hint}
    />
  );
}

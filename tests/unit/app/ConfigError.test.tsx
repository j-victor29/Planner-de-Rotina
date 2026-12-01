import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ConfigError } from '@/app/ConfigError';

describe('ConfigError', () => {
  it('avisa que o site está fora do ar e mostra o detalhe para quem administra', () => {
    render(<ConfigError message="Falta VITE_DATA_SOURCE." />);
    expect(screen.getByRole('alert')).toHaveTextContent('fora do ar');
    expect(screen.getByText('Falta VITE_DATA_SOURCE.')).toBeInTheDocument();
  });
});

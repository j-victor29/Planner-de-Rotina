import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { TaskForm } from '@/features/tasks/TaskForm';

const TODAY = '2026-11-20';

describe('TaskForm (US03)', () => {
  it('lê a duração digitada e envia em minutos', async () => {
    const onSubmit = vi.fn().mockResolvedValue(true);
    render(<TaskForm today={TODAY} onSubmit={onSubmit} />);

    await userEvent.type(screen.getByLabelText('Título'), 'TCC');
    await userEvent.type(screen.getByLabelText('Quanto tempo leva?'), '10h30');
    await userEvent.click(screen.getByRole('radio', { name: 'Alta' }));
    await userEvent.click(screen.getByRole('button', { name: 'Salvar' }));

    expect(onSubmit).toHaveBeenCalledWith({
      title: 'TCC',
      durationMinutes: 630,
      deadline: '2026-11-27',
      priority: 'alta',
    });
  });

  it('mostra os erros de validação e não envia (RN01, RN02)', async () => {
    const onSubmit = vi.fn();
    render(<TaskForm today={TODAY} onSubmit={onSubmit} />);

    await userEvent.type(screen.getByLabelText('Quanto tempo leva?'), '1:15');
    const deadline = screen.getByLabelText('Prazo');
    await userEvent.clear(deadline);
    await userEvent.type(deadline, '2026-11-19');
    await userEvent.click(screen.getByRole('button', { name: 'Salvar' }));

    expect(screen.getByText('Informe o título da tarefa.')).toBeInTheDocument();
    expect(screen.getByText('Use durações de meia em meia hora (ex.: 2h ou 2h30).')).toBeInTheDocument();
    expect(screen.getByText('O prazo não pode ser anterior a hoje.')).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('duração aceita só números, no estilo maquininha (até 4 dígitos)', async () => {
    render(<TaskForm today={TODAY} onSubmit={vi.fn()} />);
    const field = screen.getByLabelText('Quanto tempo leva?');

    await userEvent.type(field, '5');
    expect(field).toHaveValue('00h05');
    await userEvent.type(field, '30');
    expect(field).toHaveValue('05h30');
    await userEvent.type(field, '7');
    expect(field).toHaveValue('53h07');
    await userEvent.type(field, '9');
    expect(field).toHaveValue('53h07');
    await userEvent.type(field, '{Backspace}');
    expect(field).toHaveValue('05h30');
    await userEvent.type(field, 'abc');
    expect(field).toHaveValue('05h30');
  });

  it('ao editar, mostra a duração salva no formato do campo', () => {
    render(
      <TaskForm
        today={TODAY}
        onSubmit={vi.fn()}
        initialValue={{ title: 'TCC', durationMinutes: 150, deadline: '2026-11-27', priority: 'media' }}
      />,
    );
    expect(screen.getByLabelText('Quanto tempo leva?')).toHaveValue('02h30');
  });
});

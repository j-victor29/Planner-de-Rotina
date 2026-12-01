import { test, expect } from '@playwright/test';

test('RF14 - visualiza a semana de exemplo sem login', async ({ page }) => {
  await page.goto('/');

  await expect(
    page.getByRole('heading', { name: 'Sua semana', exact: true })
  ).toBeVisible();

  await expect(
    page.getByText(/semana de exemplo/i).first()
  ).toBeVisible();

  await expect(
    page.getByRole('region', { name: 'Linha do tempo' })
  ).toBeVisible();
});

test('RF14 - criar tarefa sem login exige cadastro', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'Nova tarefa', exact: true }).click();

  await expect(
    page.getByRole('dialog', { name: 'Criar conta' })
  ).toBeVisible();
});

test('RF01 - cadastro rejeita senhas diferentes', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'Começar grátis' }).click();

  const dialog = page.getByRole('dialog', { name: 'Criar conta' });

  await dialog.getByLabel('Nome', { exact: true }).fill('Usuario Teste');
  await dialog.getByLabel('E-mail', { exact: true }).fill('usuario@teste.com');
  await dialog.getByLabel('Senha', { exact: true }).fill('Senha123');
  await dialog.getByLabel('Confirmar senha', { exact: true }).fill('Outra123');

  await dialog.getByRole('button', { name: 'Criar conta', exact: true }).click();

  await expect(
    dialog.getByText('As senhas não conferem.')
  ).toBeVisible();
});

test('RNF03 - página sem rolagem horizontal', async ({ page }) => {
  await page.goto('/');

  await expect(
    page.getByRole('heading', { name: 'Sua semana', exact: true })
  ).toBeVisible();

  const possuiRolagemHorizontal = await page.evaluate(() => {
    return document.documentElement.scrollWidth > window.innerWidth;
  });

  expect(possuiRolagemHorizontal).toBe(false);
});

test('Fluxo completo - cadastro, rotina, tarefa e planejamento', async ({ page }) => {
  await page.goto('/');

  // Cadastro de usuário
  await page.getByRole('button', { name: 'Começar grátis' }).click();

  const dialog = page.getByRole('dialog', { name: 'Criar conta' });

  await dialog.getByLabel('Nome', { exact: true }).fill('Ana Teste');
  await dialog.getByLabel('E-mail', { exact: true }).fill('ana@teste.com');
  await dialog.getByLabel('Senha', { exact: true }).fill('Senha123');
  await dialog.getByLabel('Confirmar senha', { exact: true }).fill('Senha123');

  await dialog.getByRole('button', { name: 'Criar conta', exact: true }).click();

  await expect(
    page.getByRole('heading', { name: 'Vamos montar a sua semana' })
  ).toBeVisible();

  // Configuração do sono e alerta
  const bedtime = page.getByLabel('Vou dormir às');

  await bedtime.clear();
  await bedtime.pressSequentially('0100');

  await expect(page.getByText(/Dormir menos de 8h/)).toBeVisible();

  await bedtime.clear();
  await bedtime.pressSequentially('2300');

  // Cadastro de compromisso
  await page.getByLabel('Nome', { exact: true }).fill('Aula');
  await page.getByLabel('Começa às').pressSequentially('1930');
  await page.getByLabel('Termina às').pressSequentially('2230');

  await page.getByRole('button', { name: 'Adicionar compromisso' }).click();

  await expect(
    page.getByRole('button', { name: 'Remover Aula' })
  ).toBeVisible();

  await page.getByRole('button', { name: 'Continuar', exact: true }).click();

  // Preferências
  await expect(
    page.getByRole('heading', { name: 'Como você quer trabalhar?' })
  ).toBeVisible();

  await page.getByRole('button', { name: 'domingo', exact: true }).click();
  await page.getByRole('button', { name: 'Continuar', exact: true }).click();

  // Cadastro da primeira tarefa
  await page.getByLabel('Título', { exact: true }).fill('Trabalho de História');
  await page.getByLabel('Quanto tempo leva?').pressSequentially('330');
  await expect(page.getByLabel('Quanto tempo leva?')).toHaveValue('03h30');

  await page.getByRole('button', { name: 'Criar e ver minha semana' }).click();

  // Verificação do planejamento
  await expect(
    page.getByRole('heading', { name: 'Sua semana', exact: true })
  ).toBeVisible();

  await expect(
    page.getByText('Trabalho de História', { exact: true }).first()
  ).toBeVisible();
});
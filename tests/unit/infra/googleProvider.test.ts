import { describe, expect, it } from 'vitest';
import { createGoogleProvider } from '@/infra/firebase';

describe('createGoogleProvider (QA-08)', () => {
  it('sempre pede para escolher a conta', () => {
    expect(createGoogleProvider().getCustomParameters()).toEqual({ prompt: 'select_account' });
  });

  it('na reconfirmação sugere a conta logada', () => {
    expect(createGoogleProvider('ana@gmail.com').getCustomParameters()).toEqual({
      prompt: 'select_account',
      login_hint: 'ana@gmail.com',
    });
  });
});

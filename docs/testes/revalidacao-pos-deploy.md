# Revalidação depois do deploy (QA-06, QA-07, QA-08)

Roteiro manual para fechar os itens pendentes do relatório de testes depois de ligar o Firebase no site publicado.

## Causa do problema do QA-08

O site da Vercel foi publicado sem as variáveis `VITE_DATA_SOURCE` e `VITE_FIREBASE_*`. Sem elas, o app rodava em **modo mock**: o botão "Continuar com Google" entrava direto numa conta de exemplo, sem abrir o Google. Os dados também ficavam só no navegador, não no Firestore.

Correções no código:

- O login com Google sempre mostra o seletor de contas (`prompt: 'select_account'`).
- Em produção, sem configuração, o site mostra uma tela de erro em vez de cair no mock.
- No modo mock, o botão aparece como "Continuar com Google (simulado)".

## Antes de testar

1. Firebase Console → Authentication → Método de login: **Google ativado** e com e-mail de suporte.
2. Firebase Console → Authentication → Configurações → Domínios autorizados: `planner-de-rotina.vercel.app`.
3. Regras publicadas: `npm run deploy:rules`.
4. Vercel → Settings → Environment Variables (Production e Preview):
   - `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`,
     `VITE_FIREBASE_STORAGE_BUCKET`, `VITE_FIREBASE_MESSAGING_SENDER_ID`, `VITE_FIREBASE_APP_ID`
   - `VITE_DATA_SOURCE=firebase`
   - `VITE_USE_FIREBASE_EMULATORS=false`
5. Vercel → Deployments → **Redeploy** (as variáveis só entram num build novo).

## Roteiro

| # | Passo | Resultado esperado |
|---|---|---|
| 1 | Abrir o site | Semana de exemplo. Não aparece a tela "fora do ar". O botão do Google **não** tem "(simulado)". |
| 2 | Num navegador com **duas** contas Google logadas, clicar em "Continuar com Google" | Abre a janela do Google com o seletor de contas. |
| 3 | Escolher a conta B | Entra com o nome e o e-mail da conta B e vai para o passo a passo na primeira vez. |
| 4 | Sair e clicar em "Continuar com Google" de novo | O seletor aparece outra vez (não entra direto). |
| 5 | Criar conta com e-mail e senha (QA-07) | Conta criada, passo a passo aberto. |
| 6 | No passo a passo, conferir "Período preferido" | Opção "Sem preferência" (não "Tanto faz"). |
| 7 | Em "Quanto tempo leva?", digitar `5`, `3`, `0` | O campo mostra `00h05` → `00h53` → `05h30`. Letras são ignoradas; o 5º dígito também. |
| 8 | Digitar `0520` e salvar | Aviso "Use durações de meia em meia hora". |
| 9 | Firebase Console → Firestore | Existe `users/{uid}` com `settings`, `tasks` e `plan` da conta usada. |
| 10 | Entrar com outra conta (QA-06) | Não aparece nenhuma tarefa da conta anterior. |
| 11 | Perfil → Excluir conta (conta Google) | O Google pede confirmação sugerindo a conta logada. Depois, a conta e os dados somem do Firebase. |
| 12 | DevTools → Console durante os passos 2 a 11 | Nenhum erro de `Content-Security-Policy` nem de `Cross-Origin-Opener-Policy`. |

Se o passo 12 mostrar bloqueio de CSP, anote o domínio bloqueado e acrescente-o à diretiva certa no `vercel.json`.

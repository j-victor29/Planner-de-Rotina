# Plano de Testes — Planner de Rotina

**Responsável:** José Bruno<br>
**Projeto:** Planner de Rotina<br>
**Área:** Qualidade e Testes (QA)

## 1. Objetivo

O objetivo deste plano é definir como serão realizados os testes do Planner de Rotina, verificando se suas funcionalidades funcionam corretamente e se respeitam as regras estabelecidas para a organização das tarefas e dos horários.

Também serão avaliados o desempenho, a segurança e a qualidade geral do sistema.

## 2. Escopo dos testes

Serão testadas as seguintes funcionalidades:

- Cadastro, edição e exclusão de tarefas.
- Validação de títulos, duração e prazos.
- Cadastro e gerenciamento da rotina.
- Geração automática do planejamento.
- Respeito aos compromissos fixos.
- Respeito ao limite diário de atividades.
- Organização das tarefas por prazo, prioridade e duração.
- Alertas para tarefas que não podem ser encaixadas.
- Cadastro e autenticação de usuários.
- Isolamento dos dados entre diferentes contas.

Também serão avaliados o desempenho e a segurança da aplicação.

### 2.1 O que não faz parte do escopo

Não serão testados serviços externos que não estejam diretamente relacionados ao funcionamento do Planner de Rotina. Os testes de autenticação e banco de dados serão realizados em ambiente controlado, sem utilizar dados reais de produção.

## 3. Estratégia de testes

Será utilizada a pirâmide de testes, priorizando testes unitários, seguidos por testes de integração e testes ponta a ponta.

### 3.1 Testes unitários

Verificar partes específicas do sistema, principalmente as validações e o algoritmo responsável por organizar as tarefas.

Exemplos:
- Verificar se uma tarefa com duração inválida é rejeitada.
- Verificar se o prazo anterior à data atual é rejeitado.
- Verificar se o planejamento é determinístico.
- Verificar se os compromissos fixos são respeitados.
- Verificar se nenhuma atividade ultrapassa o limite diário.

### 3.2 Testes de integração

Verificar se as funcionalidades do sistema trabalham corretamente em conjunto com o Firebase.

Exemplos:
- Criar, editar e excluir tarefas.
- Salvar informações da rotina.
- Verificar se os dados de cada usuário ficam isolados.
- Confirmar que um usuário não consegue acessar os dados de outra conta.

Os testes utilizarão o Firebase Emulator.

### 3.3 Testes ponta a ponta (E2E)

Verificar os principais fluxos do sistema como se fossem utilizados por uma pessoa.

Serão avaliados:
- Cadastro e login.
- Cadastro da rotina.
- Cadastro de tarefas.
- Geração do planejamento.
- Visualização da semana.
- Exibição de alertas.

Os testes também deverão considerar a visualização em dispositivos móveis, utilizando uma largura de 360 pixels.

### 3.4 Testes não funcionais

Avaliar aspectos de desempenho e segurança.

Serão realizados:
- Teste de desempenho com 50 tarefas, com objetivo de execução inferior a 2 segundos.
- Verificação de vulnerabilidades utilizando `npm audit`.
- Análise de segurança utilizando OWASP ZAP.

## 4. Ferramentas utilizadas

| Ferramenta | Finalidade |
|---|---|
| Vitest | Testes unitários e de integração |
| Testing Library | Testes de componentes |
| Firebase Emulator | Testes com o banco de dados |
| Playwright | Testes ponta a ponta |
| npm audit | Verificação de vulnerabilidades |
| OWASP ZAP | Análise de segurança |
| GitHub Actions | Execução automatizada dos testes |

## 5. Ambiente de testes

Os testes serão realizados no ambiente de desenvolvimento do projeto, utilizando as tecnologias já presentes no repositório.

- React e TypeScript.
- Node.js e Vite.
- Vitest e Testing Library.
- Firebase Emulator.
- Playwright.

Os testes de integração deverão utilizar o emulador do Firebase, evitando alterações no banco de dados de produção.

## 6. Critérios de entrada

Antes de iniciar os testes, é necessário:

- Ter o projeto instalado e funcionando.
- Ter as dependências instaladas.
- Confirmar que os comandos de teste estão disponíveis.
- Verificar se o ambiente de testes está configurado.
- Garantir que os testes utilizem dados controlados.

## 7. Critérios de saída

O projeto será considerado validado quando atingir as seguintes metas:

| Critério | Meta |
|---|---|
| Cobertura de linhas em src/domain e src/services | Igual ou superior a 70% |
| Cenários Gherkin Must | 100% aprovados |
| Determinismo do planejamento | 100 execuções iguais |
| Desempenho com 50 tarefas | Menos de 2 segundos |
| Isolamento entre contas | Nenhum acesso indevido |
| Vulnerabilidades críticas e altas | Zero |

Essas metas deverão ser comprovadas por meio da execução dos testes e dos respectivos relatórios.

## 8. Registro e classificação de bugs

Todo problema encontrado deverá ser registrado como uma Issue no GitHub.

Cada registro deverá apresentar:
- Título do problema.
- Descrição.
- Passos para reproduzir.
- Resultado esperado.
- Resultado obtido.
- Evidência, quando disponível.

Os problemas serão classificados conforme sua gravidade:

- **Crítico:** impede o funcionamento de uma parte essencial do sistema.
- **Alto:** compromete uma funcionalidade importante.
- **Médio:** apresenta falhas que prejudicam o uso, mas possuem alternativas.
- **Baixo:** problemas visuais ou pequenos ajustes.

## 9. Considerações finais

Este plano estabelece as atividades necessárias para avaliar a qualidade do Planner de Rotina.

Os resultados serão registrados conforme os testes forem executados. Nenhum teste será considerado aprovado sem uma execução real e a verificação de seu resultado.

O objetivo final é garantir que o sistema funcione corretamente, respeite suas regras e ofereça segurança e confiabilidade aos usuários.
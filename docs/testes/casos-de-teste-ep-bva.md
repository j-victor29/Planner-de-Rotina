
# Casos de Teste — EP e BVA

**Responsável:** José Bruno<br>
**Projeto:** Planner de Rotina

## 1. Objetivo

Este documento apresenta os casos de teste utilizando Particionamento de Equivalência (EP) e Análise de Valor-Limite (BVA).

O objetivo é verificar se o sistema aceita valores válidos e rejeita valores inválidos, conforme as regras de negócio.

## 2. Casos de teste

### RN01 — Prazo da tarefa

Regra: o prazo deve ser hoje ou uma data futura.

| ID | Técnica | Entrada | Resultado esperado |
|---|---|---|---|
| CT-RN01-01 | EP | Prazo futuro | Aceitar |
| CT-RN01-02 | EP | Prazo de hoje | Aceitar |
| CT-RN01-03 | EP | Prazo anterior a hoje | Rejeitar |
| CT-RN01-04 | BVA | Ontem | Rejeitar |
| CT-RN01-05 | BVA | Hoje | Aceitar |
| CT-RN01-06 | BVA | Amanhã | Aceitar |

### RN02 — Duração da tarefa

Regra: a duração deve ser maior que zero.

| ID | Técnica | Entrada | Resultado esperado |
|---|---|---|---|
| CT-RN02-01 | EP | Duração positiva | Aceitar |
| CT-RN02-02 | EP | Duração igual a zero | Rejeitar |
| CT-RN02-03 | EP | Duração negativa | Rejeitar |
| CT-RN02-04 | BVA | 0 minuto | Rejeitar |
| CT-RN02-05 | BVA | 30 minutos | Aceitar |
| CT-RN02-06 | BVA | 15 minutos | Rejeitar, pois não respeita os intervalos de 30 minutos da RN18 |

### RN07 — Tamanho dos blocos

Regra: os blocos devem ter entre 30 minutos e 2 horas, em intervalos de 30 minutos. Blocos menores que 1 hora somente podem ser utilizados para o tempo restante da tarefa.

| ID | Técnica | Entrada | Resultado esperado |
|---|---|---|---|
| CT-RN07-01 | EP | Bloco de 60 minutos | Aceitar |
| CT-RN07-02 | EP | Bloco inferior a 30 minutos | Rejeitar |
| CT-RN07-03 | EP | Bloco superior a 120 minutos | Rejeitar |
| CT-RN07-04 | BVA | 0 minuto | Rejeitar |
| CT-RN07-05 | BVA | 30 minutos como restante da tarefa | Aceitar |
| CT-RN07-06 | BVA | 120 minutos | Aceitar |
| CT-RN07-07 | BVA | 150 minutos | Rejeitar |

### RN09 — Limite diário

Regra: o limite deve estar entre 1 e 16 horas, em intervalos de 30 minutos.

| ID | Técnica | Entrada | Resultado esperado |
|---|---|---|---|
| CT-RN09-01 | EP | Limite de 8 horas | Aceitar |
| CT-RN09-02 | EP | Limite inferior a 1 hora | Rejeitar |
| CT-RN09-03 | EP | Limite superior a 16 horas | Rejeitar |
| CT-RN09-04 | BVA | 30 minutos | Rejeitar |
| CT-RN09-05 | BVA | 1 hora | Aceitar |
| CT-RN09-06 | BVA | 16 horas | Aceitar |
| CT-RN09-07 | BVA | 16 horas e 30 minutos | Rejeitar |

### RN10 — Compromisso fixo

Regra: o horário final deve ser maior que o horário inicial.

| ID | Técnica | Entrada | Resultado esperado |
|---|---|---|---|
| CT-RN10-01 | EP | Fim maior que início | Aceitar |
| CT-RN10-02 | EP | Fim menor que início | Rejeitar |
| CT-RN10-03 | EP | Fim igual ao início | Rejeitar |
| CT-RN10-04 | BVA | Início 10:00 e fim 10:00 | Rejeitar |
| CT-RN10-05 | BVA | Início 10:00 e fim 10:30 | Aceitar |

### RN16 — Alerta de sono

Regra: o sistema deve emitir um alerta quando o período de sono for inferior a 8 horas.

| ID | Técnica | Entrada | Resultado esperado |
|---|---|---|---|
| CT-RN16-01 | EP | Sono inferior a 8 horas | Exibir alerta |
| CT-RN16-02 | EP | Sono igual ou superior a 8 horas | Não exibir alerta |
| CT-RN16-03 | BVA | 7h30 de sono | Exibir alerta |
| CT-RN16-04 | BVA | 8h de sono | Não exibir alerta |

### RN17 — Horários de meia em meia hora

Regra: os horários devem respeitar intervalos de 30 minutos.

| ID | Técnica | Entrada | Resultado esperado |
|---|---|---|---|
| CT-RN17-01 | EP | Horário em intervalo de 30 minutos | Aceitar |
| CT-RN17-02 | EP | Horário fora do intervalo | Rejeitar |
| CT-RN17-03 | BVA | 19:00 | Aceitar |
| CT-RN17-04 | BVA | 19:15 | Rejeitar |
| CT-RN17-05 | BVA | 19:30 | Aceitar |
| CT-RN17-06 | BVA | 24:00 | Aceitar |
| CT-RN17-07 | BVA | 24:30 | Rejeitar |

### RN18 — Duração digitada em horas

Regra: a duração deve ser digitada em horas e aceitar apenas múltiplos de 30 minutos. O limite máximo é de 200 horas, conforme RN15.

| ID | Técnica | Entrada | Resultado esperado |
|---|---|---|---|
| CT-RN18-01 | EP | Duração em múltiplo de 30 minutos | Aceitar |
| CT-RN18-02 | EP | Duração que não seja múltiplo de 30 minutos | Rejeitar |
| CT-RN18-03 | BVA | 0 | Rejeitar |
| CT-RN18-04 | BVA | 0:30 | Aceitar |
| CT-RN18-05 | BVA | 1:15 | Rejeitar |
| CT-RN18-06 | BVA | 200 horas | Aceitar |
| CT-RN18-07 | BVA | 200 horas e 30 minutos | Rejeitar |

### RN19 — Horários de dormir e acordar

Regra: os horários não podem ser iguais e o período acordado deve ser de pelo menos 1 hora.

| ID | Técnica | Entrada | Resultado esperado |
|---|---|---|---|
| CT-RN19-01 | EP | Período acordado válido | Aceitar |
| CT-RN19-02 | EP | Horários iguais | Rejeitar |
| CT-RN19-03 | EP | Período acordado inferior a 1 hora | Rejeitar |
| CT-RN19-04 | BVA | Período acordado de 30 minutos | Rejeitar |
| CT-RN19-05 | BVA | Período acordado de 1 hora | Aceitar |

### RN21 — Dias disponíveis

Regra: o usuário deve possuir pelo menos um dia disponível na semana.

| ID | Técnica | Entrada | Resultado esperado |
|---|---|---|---|
| CT-RN21-01 | EP | Pelo menos um dia disponível | Aceitar |
| CT-RN21-02 | EP | Todos os dias como descanso | Rejeitar |
| CT-RN21-03 | BVA | Seis dias de descanso | Aceitar |
| CT-RN21-04 | BVA | Sete dias de descanso | Rejeitar |

## 3. Resultado da execução

Os casos acima representam o planejamento dos testes. Os resultados reais deverão ser preenchidos após a execução no sistema.

| Regra | Casos planejados | Situação |
|---|---:|---|
| RN01 | 6 | Pendente de execução |
| RN02 | 6 | Pendente de execução |
| RN07 | 7 | Pendente de execução |
| RN09 | 7 | Pendente de execução |
| RN10 | 5 | Pendente de execução |
| RN16 | 4 | Pendente de execução |
| RN17 | 7 | Pendente de execução |
| RN18 | 7 | Pendente de execução |
| RN19 | 5 | Pendente de execução |
| RN21 | 4 | Pendente de execução |
| **Total** | **58** | **Pendente de execução** |

## 4. Conclusão

Os casos de teste foram organizados utilizando Particionamento de Equivalência e Análise de Valor-Limite, contemplando os requisitos definidos no projeto.

A execução dos casos permitirá verificar as entradas válidas, inválidas e os limites das regras de negócio, contribuindo para a confiabilidade do Planner de Rotina.

# Análise de Segurança — OWASP ZAP

**Projeto:** Planner de Rotina<br>
**Responsável:** José Bruno<br>
**Data:** 29/11/2026<br>
**Ferramenta:** OWASP ZAP 2.17.1<br>
**Aplicação:** https://planner-de-rotina.vercel.app/

## 1. Objetivo

Analisar a aplicação utilizando o OWASP ZAP para identificar possíveis problemas de segurança.

## 2. Metodologia

Foi realizada uma análise passiva com navegação pela aplicação publicada. Não foram realizados ataques ativos.

## 3. Resultado geral

| Classificação | Tipos de alerta |
|---|---:|
| Alto | 0 |
| Médio | 4 |
| Baixo | 4 |
| Informativo | 4 |
| **Total** | **12** |

## 4. Alertas identificados

### Risco médio
- Configuração incorreta entre domínios.
- Content Security Policy (CSP) ausente.
- Cabeçalho de proteção contra clickjacking ausente.
- Atributo Sub Resource Integrity (SRI) ausente.

### Risco baixo
- Divulgação de data e hora Unix.
- Divulgação da versão do servidor.
- Strict-Transport-Security ausente.
- X-Content-Type-Options ausente.

### Informativos
- Comentários suspeitos.
- Aplicação Web moderna identificada.
- Revisão das diretivas Cache-Control.
- Conteúdo recuperado do cache.

## 5. Conclusão

A análise passiva não identificou alertas de risco alto. Foram encontrados alertas médios e baixos, principalmente relacionados a cabeçalhos HTTP e configurações de segurança.

Esses resultados indicam pontos que precisam ser avaliados pela equipe. A ausência de alertas altos não comprova que a aplicação esteja livre de vulnerabilidades.

## 6. Evidência

Relatório completo: `docs/testes/relatorio-owasp-zap.html`

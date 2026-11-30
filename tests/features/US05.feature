
# language: pt
Funcionalidade: Visão semanal
 Como usuário
 Quero ver o plano por semana
 Para ter uma visão clara da minha rotina

 Cenário: Navegar entre semanas
  Dado que estou vendo a semana de 15/11/2026 a 21/11/2026
  Quando clico em "Próxima semana"
  Então vejo a semana de 22/11/2026 a 28/11/2026

 Cenário: Compromissos e blocos aparecem juntos
  Dado que tenho "Aula" na segunda às 19:00 e um bloco de "TCC" na segunda às 14:00
  Quando abro a visão semanal
  Então vejo "Aula" e "TCC" na coluna de segunda-feira


# language: pt
Funcionalidade: Compromissos fixos
 Como usuário
 Quero cadastrar meus compromissos fixos
 Para que esses horários fiquem bloqueados

 Cenário: Compromisso bloqueia o horário
  Dado que cadastrei "Aula" de segunda a sexta das 19:00 às 22:00
  Quando gero o plano
  Então nenhum bloco de tarefa é alocado entre 19:00 e 22:00 nesses dias

 Cenário: Horário de fim antes do início
  Quando tento cadastrar "Aula" das 22:00 às 19:00
  Então vejo a mensagem "O horário de fim deve ser depois do início"
  E o compromisso não é salvo

 Esquema do Cenário: Horários de meia em meia hora
  Quando cadastro "Aula" começando às <inicio>
  Então vejo <resultado>

 Exemplos:
  | inicio | resultado |
  | 19:00  | o compromisso salvo |
  | 19:15  | "Use horários de meia em meia hora (ex.: 19:00 ou 19:30)." |

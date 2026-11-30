
# language: pt
Funcionalidade: Cadastro de tarefas
 Como usuário
 Quero cadastrar tarefas com duração, prazo e prioridade
 Para que o sistema saiba o que planejar

 Cenário: Tarefa válida
  Dado que hoje é 20/11/2026
  Quando cadastro "TCC" com duração de 10 horas, prazo 11/12/2026 e prioridade "alta"
  Então a tarefa aparece na minha lista

 Esquema do Cenário: Dados inválidos são rejeitados
  Dado que hoje é 20/11/2026
  Quando cadastro uma tarefa com duração <duracao> e prazo <prazo>
  Então vejo a mensagem "<mensagem>"

 Exemplos:
  | duracao | prazo      | mensagem                              |
  | 0       | 30/11/2026 | A duração deve ser maior que zero     |
  | -1      | 30/11/2026 | A duração deve ser maior que zero     |
  | 2       | 19/11/2026 | O prazo não pode ser anterior a hoje  |

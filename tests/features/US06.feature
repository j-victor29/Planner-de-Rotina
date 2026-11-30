
# language: pt
Funcionalidade: Alerta quando a tarefa não cabe
 Como usuário
 Quero ser avisado quando não há tempo suficiente
 Para decidir o que fazer em vez de receber um plano impossível

 Cenário: Tempo livre insuficiente
  Dado que tenho 6 horas livres até o prazo de "TCC"
  E "TCC" precisa de 10 horas
  Quando gero o plano
  Então vejo o alerta "TCC não cabe no prazo"
  E vejo o texto "Faltam 4h de tempo livre até a entrega."

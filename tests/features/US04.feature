
# language: pt
Funcionalidade: Geração automática do plano
 Como usuário
 Quero gerar um plano automático
 Para não deixar tudo para o final

 Cenário: Tarefa longa é distribuída em vários dias
  Dado que tenho 4 horas livres por dia
  E meu limite diário é de 3 horas
  E cadastrei "TCC" com 10 horas e prazo daqui a 21 dias
  Quando gero o plano
  Então "TCC" é dividida em blocos de 30 minutos a 2 horas
  E a soma dos blocos é 10 horas
  E nenhum dia passa de 3 horas de blocos

 Cenário: Prazo mais próximo vem primeiro
  Dado que cadastrei "Relatório" com prazo daqui a 3 dias
  E cadastrei "TCC" com prazo daqui a 20 dias
  Quando gero o plano
  Então o primeiro bloco do plano é de "Relatório"

 Cenário: Plano determinístico
  Dado um conjunto fixo de rotina e tarefas
  Quando gero o plano duas vezes
  Então os dois planos são idênticos

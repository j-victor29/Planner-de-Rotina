
# language: pt
Funcionalidade: Cadastro e login
 Como novo usuário
 Quero me cadastrar e fazer login
 Para ter meu planejamento salvo e privado

 Cenário: Cadastro com dados válidos
  Dado que estou na tela de cadastro
  Quando informo nome "Ana", e-mail "ana@teste.com" e senha "Senha123"
  Então minha conta é criada
  E sou direcionado para "Vamos montar a sua semana"

 Cenário: Login com senha incorreta
  Dado que existe a conta "ana@teste.com"
  Quando faço login com a senha "errada"
  Então vejo a mensagem "E-mail ou senha inválidos"
  E continuo na tela de login

 Cenário: Usuário não acessa dados de outra conta
  Dado que "ana@teste.com" possui a tarefa "TCC"
  Quando "carlos@teste.com" faz login
  Então ele não vê a tarefa "TCC"

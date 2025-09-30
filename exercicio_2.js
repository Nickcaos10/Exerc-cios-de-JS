// exercicio_2.js - Verificar maioridade

/*
Enunciado:
Crie um programa que armazene a idade de uma pessoa e informe se ela é maior de idade (18 anos ou mais) ou menor de idade.
*/

// Definindo uma variável para a idade
let idade = 20;

// Você pode mudar o valor de 'idade' para testar diferentes cenários:
// let idade = 15;
// let idade = 18;

console.log(`Verificando a idade: ${idade} anos`);

// Estrutura If / Else para verificar a maioridade
if (idade >= 18) {
  console.log("A pessoa é maior de idade.");
} else {
  console.log("A pessoa é menor de idade.");
}

// Explicação:
// O 'if' (se) verifica se a 'idade' é maior ou igual a 18. Se for, significa que a pessoa é maior de idade.
// O 'else' (senão) é executado se a condição do 'if' for falsa, ou seja, se a 'idade' for menor que 18, indicando que a pessoa é menor de idade.


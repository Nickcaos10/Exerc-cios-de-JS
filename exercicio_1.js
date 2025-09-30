// exercicio_1.js - Verificador de número positivo ou negativo

/*
Enunciado:
Peça ao usuário (ou defina uma variável) com um número. Verifique se o número é positivo, negativo ou igual a zero, e exiba uma mensagem no console com o resultado.
*/

// Definindo uma variável com um número para teste
let numero = 7;

// Você pode mudar o valor de 'numero' para testar diferentes cenários:
// let numero = -3;
// let numero = 0;

console.log(`Verificando o número: ${numero}`);

// Estrutura If / Else para verificar a condição do número
if (numero > 0) {
  console.log("O número é positivo!");
} else if (numero < 0) {
  console.log("O número é negativo!");
} else {
  console.log("O número é zero!");
}

// Explicação:
// O 'if' (se) verifica a primeira condição. Se 'numero' for maior que 0, ele executa o código dentro do primeiro bloco.
// O 'else if' (senão se) verifica a segunda condição SOMENTE se a primeira for falsa. Se 'numero' for menor que 0, ele executa o código dentro do segundo bloco.
// O 'else' (senão) é executado SOMENTE se TODAS as condições anteriores (if e else if) forem falsas. Neste caso, significa que o número não é maior que zero e nem menor que zero, então ele só pode ser zero.


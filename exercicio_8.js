// exercicio_8.js - Arrow Function: Verificar se número é par

/*
Enunciado:
Crie uma arrow function chamada `ehPar` que receba um número e retorne `true` se for par, e `false` se for ímpar.
*/

// Uma arrow function é uma forma mais curta e moderna de escrever funções em JavaScript.
// Ela é especialmente útil para funções simples, como esta.

// `const ehPar = (numero) => { ... }`
// `const` porque a função não vai mudar.
// `ehPar` é o nome da nossa função.
// `(numero)` são os parâmetros (o que a função precisa para trabalhar). Se tiver só um parâmetro, os parênteses são opcionais.
// `=>` é a "flecha" que indica que é uma arrow function.
// `{ ... }` é o corpo da função, onde o trabalho é feito.

const ehPar = (numero) => {
  // Um número é par se o resto da divisão dele por 2 for 0.
  // O operador `%` (módulo) nos dá o resto de uma divisão.
  // Se `numero % 2` for igual a 0, significa que o número é par.
  return numero % 2 === 0;
};

// Agora, vamos testar nossa arrow function!
console.log(`O número 4 é par? ${ehPar(4)}`);   // Deve exibir true
console.log(`O número 7 é par? ${ehPar(7)}`);   // Deve exibir false
console.log(`O número 0 é par? ${ehPar(0)}`);   // Deve exibir true
console.log(`O número -2 é par? ${ehPar(-2)}`); // Deve exibir true

// Explicação:
// Quando chamamos `ehPar(4)`, a função recebe o 4.
// Ela calcula `4 % 2`, que é 0 (porque 4 dividido por 2 dá 2 e o resto é 0).
// A condição `0 === 0` é verdadeira, então a função retorna `true`.

// Quando chamamos `ehPar(7)`, a função recebe o 7.
// Ela calcula `7 % 2`, que é 1 (porque 7 dividido por 2 dá 3 e o resto é 1).
// A condição `1 === 0` é falsa, então a função retorna `false`.


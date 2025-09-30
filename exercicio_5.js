// exercicio_5.js - Contagem regressiva com Laço While

/*
Enunciado:
Crie um programa que conte de 10 até 1, usando um laço `while`, e exiba os números no console.
*/

console.log("Iniciando contagem regressiva de 10 a 1:");

// O laço `while` é como um guarda que fica na porta e só deixa você passar (ou seja, só executa o código) ENQUANTO uma condição for verdadeira.
// 1. Inicialização: `let contador = 10` -> A gente começa com uma variável `contador` valendo 10.
let contador = 10;

// 2. Condição: `while (contador >= 1)` -> O laço vai continuar rodando ENQUANTO o `contador` for maior ou igual a 1.
while (contador >= 1) {
  console.log(contador);
  // 3. Decremento: `contador--` -> Depois de cada rodada, a gente diminui o valor do `contador` em 1 (o `contador--` é o mesmo que `contador = contador - 1`).
  // É MUITO importante ter essa linha de decremento (ou incremento, dependendo do caso) dentro do `while`.
  // Se a gente esquecer, o `contador` nunca vai mudar, a condição `contador >= 1` nunca vai se tornar falsa, e o laço vai rodar para sempre (isso é chamado de "loop infinito" e trava o programa!).
  contador--;
}

// Explicação:
// O `while` começa com `contador` em 10. A condição `10 >= 1` é verdadeira, então ele imprime 10 e `contador` vira 9.
// Depois, `contador` é 9. A condição `9 >= 1` é verdadeira, ele imprime 9 e `contador` vira 8.
// ... e assim por diante, até que `contador` vira 1. A condição `1 >= 1` ainda é verdadeira, ele imprime 1 e `contador` vira 0.
// Agora, `contador` é 0. A condição `0 >= 1` é falsa, então o laço para.


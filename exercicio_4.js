// exercicio_4.js - Tabuada com Laço For

/*
Enunciado:
Crie um programa que exiba a tabuada de multiplicação de um número definido em uma variável. Use um `for` para mostrar os resultados de 1 a 10.
*/

// Definindo o número para o qual queremos a tabuada
let numeroTabuada = 5;

console.log(`Tabuada do ${numeroTabuada}:`);

// Usamos o laço `for` novamente, porque sabemos que queremos multiplicar o número de 1 a 10 (ou seja, 10 vezes).
// A lógica é bem parecida com a contagem progressiva:
// 1. Inicialização: `let i = 1` -> Começamos com o multiplicador `i` valendo 1.
// 2. Condição: `i <= 10` -> O laço continua enquanto `i` for de 1 até 10.
// 3. Incremento: `i++` -> Aumentamos o `i` em 1 a cada rodada.
for (let i = 1; i <= 10; i++) {
  // Dentro do laço, a gente calcula o resultado da multiplicação e imprime.
  // `numeroTabuada * i` faz a conta (ex: 5 * 1, depois 5 * 2, etc.).
  // `console.log` mostra o resultado de um jeito bonitinho.
  console.log(`${numeroTabuada} x ${i} = ${numeroTabuada * i}`);
}

// Explicação:
// Imagine que o `for` é um robô que faz a mesma tarefa várias vezes.
// Na primeira vez, ele pega o `numeroTabuada` (que é 5) e multiplica por `i` (que é 1). Ele vê que 5 x 1 = 5 e fala: "5 x 1 = 5!".
// Aí ele aumenta o `i` para 2. Na segunda vez, ele pega o 5 e multiplica por 2. Ele vê que 5 x 2 = 10 e fala: "5 x 2 = 10!".
// Ele faz isso até o `i` chegar a 10. Quando `i` vira 11, ele percebe que já fez todas as contas que precisava e para.


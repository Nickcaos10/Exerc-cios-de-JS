// exercicio_3.js - Contagem progressiva com Laço For

/*
Enunciado:
Use um laço `for` para exibir os números de 1 até 10 no console.
*/

console.log("Iniciando contagem progressiva de 1 a 10:");

// O laço 'for' é perfeito para quando sabemos quantas vezes queremos repetir algo.
// Ele tem 3 partes importantes dentro dos parênteses, separadas por ponto e vírgula:
// 1. Inicialização: `let i = 1` -> Aqui a gente cria uma variável `i` (de 'índice' ou 'iterador') e diz que ela começa valendo 1.
// 2. Condição: `i <= 10` -> O laço vai continuar rodando ENQUANTO essa condição for verdadeira. Assim que `i` passar de 10, o laço para.
// 3. Incremento: `i++` -> Depois de cada rodada do laço, a gente aumenta o valor de `i` em 1 (o `i++` é o mesmo que `i = i + 1`).
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// Explicação:
// Na primeira rodada, `i` é 1. A condição `1 <= 10` é verdadeira, então ele imprime 1. Depois, `i` vira 2.
// Na segunda rodada, `i` é 2. A condição `2 <= 10` é verdadeira, então ele imprime 2. Depois, `i` vira 3.
// ... e assim por diante, até que `i` vira 10. A condição `10 <= 10` ainda é verdadeira, ele imprime 10. Depois, `i` vira 11.
// Agora, `i` é 11. A condição `11 <= 10` é falsa, então o laço para.


// exercicio_9.js - Função + Laço: Somar todos os números até um limite

/*
Enunciado:
Crie uma função chamada `somarAte` que receba um número e retorne a soma de todos os números de 1 até esse número.
Exemplo: `somarAte(5)` deve retornar `15` (1 + 2 + 3 + 4 + 5).
*/

// Esta função vai ser como um "contador de dinheiro" que soma tudo que vê pela frente até um certo ponto.
function somarAte(limite) {
  // Primeiro, a gente precisa de um lugar para guardar a soma. Começamos com 0, porque ainda não somamos nada.
  let soma = 0;

  // Agora, vamos usar um laço `for` para ir de 1 até o `limite` que a gente recebeu.
  // `i` vai ser cada número que a gente quer somar.
  for (let i = 1; i <= limite; i++) {
    // A cada rodada do laço, a gente pega o número atual (`i`) e adiciona na nossa `soma`.
    // `soma = soma + i` é o mesmo que `soma += i`.
    soma += i;
  }

  // Depois que o laço termina (ou seja, somamos todos os números até o `limite`),
  // a função "devolve" o valor final da `soma`.
  return soma;
}

// Vamos testar a nossa função!
console.log(`A soma de 1 até 5 é: ${somarAte(5)}`);   // Deve exibir 15 (1+2+3+4+5)
console.log(`A soma de 1 até 10 é: ${somarAte(10)}`); // Deve exibir 55 (1+2+...+10)
console.log(`A soma de 1 até 1 é: ${somarAte(1)}`);   // Deve exibir 1
console.log(`A soma de 1 até 0 é: ${somarAte(0)}`);   // Deve exibir 0 (o laço não roda)

// Explicação:
// Quando chamamos `somarAte(5)`:
// - `soma` começa em 0.
// - O laço começa com `i = 1`. `soma` vira `0 + 1 = 1`.
// - `i` vira 2. `soma` vira `1 + 2 = 3`.
// - `i` vira 3. `soma` vira `3 + 3 = 6`.
// - `i` vira 4. `soma` vira `6 + 4 = 10`.
// - `i` vira 5. `soma` vira `10 + 5 = 15`.
// - `i` vira 6. A condição `i <= limite` (6 <= 5) é falsa, o laço para.
// - A função retorna 15.


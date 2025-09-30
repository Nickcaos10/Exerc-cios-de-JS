// exercicio_7.js - Função: Soma de dois números

/*
Enunciado:
Crie uma função tradicional chamada `somar` que receba dois números como parâmetros e retorne a soma entre eles. Exiba o resultado no console.
*/

// Uma função tradicional é como uma pequena máquina que faz um trabalho específico.
// A gente dá um nome para ela (`somar`), diz o que ela precisa para trabalhar (os `parametros` entre parênteses),
// e o que ela vai fazer (o código dentro das chaves `{}`).

function somar(numero1, numero2) {
  // `numero1` e `numero2` são os "ingredientes" que a função precisa.
  // O `return` é o que a função "devolve" depois de fazer o trabalho.
  return numero1 + numero2;
}

// Agora, vamos usar a nossa função!
// A gente "chama" a função `somar` e passa os números que queremos somar.
let resultado1 = somar(5, 3); // Aqui, 5 vai para `numero1` e 3 vai para `numero2`
console.log(`A soma de 5 e 3 é: ${resultado1}`); // Deve exibir 8

let resultado2 = somar(10, -2);
console.log(`A soma de 10 e -2 é: ${resultado2}`); // Deve exibir 8

let resultado3 = somar(0, 100);
console.log(`A soma de 0 e 100 é: ${resultado3}`); // Deve exibir 100

// Explicação:
// Quando chamamos `somar(5, 3)`, o JavaScript vai lá na função `somar`.
// Ele vê que `numero1` agora é 5 e `numero2` é 3.
// A função calcula `5 + 3`, que dá 8.
// O `return 8;` faz com que o valor 8 seja o "resultado" da chamada da função.
// Então, `resultado1` recebe esse 8.


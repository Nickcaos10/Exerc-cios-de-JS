// exercicio_10.js - Função + If/Else: Verificar se um número é primo

/*
Enunciado:
Crie uma função chamada `ehPrimo` que receba um número e retorne `true` se ele for primo, ou `false` caso contrário.
Dica: um número primo só é divisível por 1 e por ele mesmo.
*/

// Uma função para verificar se um número é primo é um bom exemplo de como combinar lógica condicional (If/Else)
// e laços de repetição para resolver um problema mais complexo.

function ehPrimo(numero) {
  // Primeiro, vamos lidar com os casos especiais, que são os "chatinhos" que não seguem a regra geral.
  // 1. Números menores ou iguais a 1 NÃO são primos por definição.
  if (numero <= 1) {
    return false; // Já sabemos que não é primo, então a função termina aqui.
  }

  // 2. O número 2 é o único número primo PAR. Ele é especial!
  if (numero === 2) {
    return true; // É primo, a função termina aqui.
  }

  // 3. Se o número for maior que 2 e for PAR, ele NÃO é primo (porque já sabemos que 2 é o único par primo).
  // Qualquer outro número par será divisível por 2, além de 1 e ele mesmo.
  if (numero % 2 === 0) {
    return false; // Não é primo, a função termina aqui.
  }

  // Agora, para os números ÍMPARES maiores que 2, a gente precisa verificar se eles são divisíveis por outros números.
  // A gente só precisa verificar divisores ímpares, começando do 3, até a raiz quadrada do número.
  // Por que a raiz quadrada? Porque se um número tem um divisor maior que sua raiz quadrada,
  // ele obrigatoriamente terá um divisor menor que sua raiz quadrada. Então, verificar até a raiz quadrada já basta!
  // `Math.sqrt(numero)` calcula a raiz quadrada.
  for (let i = 3; i <= Math.sqrt(numero); i += 2) { // `i += 2` para verificar apenas números ímpares
    // Se o número for divisível por `i` (ou seja, o resto da divisão for 0),
    // então ele tem outro divisor além de 1 e ele mesmo, o que significa que NÃO é primo.
    if (numero % i === 0) {
      return false; // Não é primo, a função termina aqui.
    }
  }

  // Se a gente passou por todas as verificações e não encontrou nenhum divisor (além de 1 e ele mesmo),
  // então o número é primo!
  return true;
}

// Vamos testar a nossa função com alguns números!
console.log(`O número 7 é primo? ${ehPrimo(7)}`);     // Deve exibir true
console.log(`O número 10 é primo? ${ehPrimo(10)}`);   // Deve exibir false (divisível por 2 e 5)
console.log(`O número 2 é primo? ${ehPrimo(2)}`);     // Deve exibir true
console.log(`O número 1 é primo? ${ehPrimo(1)}`);     // Deve exibir false
console.log(`O número 0 é primo? ${ehPrimo(0)}`);     // Deve exibir false
console.log(`O número 13 é primo? ${ehPrimo(13)}`);   // Deve exibir true
console.log(`O número 9 é primo? ${ehPrimo(9)}`);     // Deve exibir false (divisível por 3)
console.log(`O número 29 é primo? ${ehPrimo(29)}`);   // Deve exibir true

// Explicação:
// - Para `ehPrimo(7)`:
//   - Não é <= 1.
//   - Não é 2.
//   - Não é par.
//   - O laço vai de `i = 3` até `Math.sqrt(7)` (aprox. 2.64). Como `i` começa em 3, a condição `i <= 2.64` é falsa logo de cara.
//   - O laço não roda, e a função retorna `true`.

// - Para `ehPrimo(10)`:
//   - Não é <= 1.
//   - Não é 2.
//   - É par (`10 % 2 === 0`), então retorna `false`.


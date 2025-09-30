// exercicio_6.js - Digitação de senha com Laço Do...While

/*
Enunciado:
Simule um sistema de login que só aceita a senha "1234". Use um `do...while` para continuar pedindo a senha (com `prompt`, se quiser) até o usuário digitar corretamente.
(ou simule a tentativa com uma variável se estiver só no console sem entrada do usuário)
*/

console.log("Simulação de sistema de login.");

// A senha correta que o sistema espera
const senhaCorreta = "1234";
// Variável para simular a senha digitada pelo usuário. Vamos começar com uma senha errada.
let senhaDigitada = "";

// O laço `do...while` é um pouco diferente do `while`.
// Ele GARANTE que o bloco de código dentro do `do` será executado pelo menos uma vez,
// ANTES de verificar a condição do `while`.
// Isso é perfeito para situações onde você precisa fazer algo (como pedir uma senha)
// e SÓ DEPOIS verificar se a condição para continuar (ou parar) é verdadeira.

do {
  console.log("Por favor, digite a senha.");
  // Aqui, estamos simulando a digitação da senha.
  // Na primeira vez, vamos simular uma senha errada.
  // Na segunda vez (se o laço rodar de novo), vamos simular a senha correta.
  if (senhaDigitada === "") {
    senhaDigitada = "senhaErrada"; // Primeira tentativa errada
    console.log(`Tentativa: ${senhaDigitada} (errada)`);
  } else if (senhaDigitada === "senhaErrada") {
    senhaDigitada = senhaCorreta; // Segunda tentativa correta
    console.log(`Tentativa: ${senhaDigitada} (correta)`);
  }

  // Se você estivesse usando `prompt` no navegador, seria assim:
  // senhaDigitada = prompt("Digite a senha:");

  if (senhaDigitada !== senhaCorreta) {
    console.log("Senha incorreta. Tente novamente.\n");
  }

} while (senhaDigitada !== senhaCorreta);

console.log("\nSenha correta! Login efetuado com sucesso.");

// Explicação:
// 1. O código dentro do `do` é executado. A `senhaDigitada` é definida como "senhaErrada" (simulando a primeira tentativa).
// 2. A condição `senhaDigitada !== senhaCorreta` é verificada. Como "senhaErrada" é diferente de "1234", a condição é verdadeira.
// 3. O laço `do...while` executa o bloco `do` novamente.
// 4. Desta vez, a `senhaDigitada` é definida como "1234" (simulando a segunda tentativa).
// 5. A condição `senhaDigitada !== senhaCorreta` é verificada novamente. Como "1234" NÃO é diferente de "1234", a condição é falsa.
// 6. O laço para, e a mensagem de sucesso é exibida.


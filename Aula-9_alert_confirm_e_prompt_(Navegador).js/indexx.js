//alert = Imprime uma mensagem de alerta na página
  // alert('Com a nossa mensagem');

//confirm = Abre uma janela para confirmarmos ou não. Se confirmar = true. Se não confirmar = false.
  // confirm('Deseja realmente executar?');

// prompt = Cria um campo para digitar oque quiser. E retornará oque foi digitado
  // prompt('Digite seu nome:');



let num11 = prompt(`Digite um número aqui.`);
let num22 = prompt(`Digite outro número aqui.`);

num11 = parseInt(num11); // ou num11 = Number(num11);
num22 = parseInt(num22); // ou num22 = Number(num22);


console.log(typeof num11, typeof num22);

let resultado = num11 + num22;

alert(`O resultado é ${resultado},`);
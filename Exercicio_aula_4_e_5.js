//Fazer os cauculos de imc e concatenar informações.

const nome = 'Marcos André';
const sobrenome = 'Oliveira dos Santos';
const idade = 24
const peso = 76
const altura = 1.82
let imc; // altura * altura / peso
let anoNascimento;

imc = peso / (altura*altura);
anoNascimento = 2026-idade;

console.log(nome,sobrenome,'tem',idade,'anos, pesa',peso,'kg, tem',altura,'de altura, e seu imc é de',imc,'. Nascido no ano', anoNascimento,'.');
// Melhor forma de declarar variáveis é usando crases e %{}
console.log(`${nome} ${sobrenome} tem ${idade} anos, pesa ${peso} kg, tem ${altura} de altura, e seu imc é de ${imc}. Nascido no ano ${anoNascimento}`);
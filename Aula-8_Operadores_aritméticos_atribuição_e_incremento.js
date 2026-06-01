/*
1. Operadores AritméticosUsados 

Adição (+): Soma dois valores. Ex: 5 + 2 = 7.

Subtração (-): Subtrai o valor da direita do valor da esquerda. Ex: 5 - 2 = 3.

Multiplicação (*): Multiplica valores. Ex: 5 * 2 = 10.

Divisão (/): Divide o operando da esquerda pelo da direita. Ex: 5 / 2 = 2.5.

Resto ou Módulo (%): Retorna o resto de uma divisão inteira. Ex: 5 % 2 = 1 (pois sobra 1).

Exponenciação ($$):** Eleva um número à potência do outro. Ex: 5 ** 2 = 25.
*/

const num1 = 10;
const num2 = 2;
let resultado;

resultado = num1 + num2;
console.log(`${resultado}`);

resultado = num1 - num2;
console.log(`${resultado}`);

resultado = num1 * num2;
console.log(`${resultado}`);

resultado = num1 / num2;
console.log(`${resultado}`);

resultado = num1 % num2;
console.log(`${resultado}`);

resultado = num1 ** num2;
console.log(`${resultado}`);

console.log('----------------------------------------------------------------')

/*
2. Operadores de Atribuição

Atribuição básica (\(=\)): let x = 10; (define x como 10).

Atribuição com adição (\(+=\)): x += 5; é o mesmo que x = x + 5;.

Atribuição com subtração (\(-=\)): x -= 2; é o mesmo que x = x - 2;.

Atribuição com multiplicação (\(*=\)): x *= 2; é o mesmo que x = x * 2;.

Atribuição com divisão (\(/=\)): x /= 2; é o mesmo que x = x / 2;.
*/

// Começamos definindo um valor inicial para o resultado
resultado = 10; 

resultado += num2;            // Atribuição com Adição (resultado = resultado + num2)
console.log(`${resultado}`);

resultado -= num2;           // Atribuição com Subtração (resultado = resultado - num2)
console.log(`${resultado}`);

resultado *= num2;          // Atribuição com Multiplicação (resultado = resultado * num2)
console.log(`${resultado}`);

resultado /= num2;          // Atribuição com Divisão (resultado = resultado / num2)
console.log(`${resultado}`);

console.log('----------------------------------------------------------------')

/*
3. Operadores de Incremento e Decremento

*/

// Pós-incremento: usa o valor atual e depois soma 1
console.log(resultado++); // Imprime 10 (mas o valor interno vira 11)
console.log(resultado);   // Imprime 11

// Pré-incremento: soma 1 primeiro e depois usa o valor
console.log(++resultado); // Imprime 12 (já somou direto)

// Pós-decremento: usa o valor atual e depois subtrai 1
console.log(resultado--); // Imprime 12 (mas o valor interno vira 11)
console.log(resultado);
// Pré-decremento: subtrai 1 primeiro e depois usa o valor
console.log(--resultado); // Imprime 10
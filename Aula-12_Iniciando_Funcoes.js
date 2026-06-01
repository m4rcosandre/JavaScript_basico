function saudacao(nome) {
    console.log(`Bom dia ${nome}`);
    return nome;
};

const variavel = saudacao('Pedro');
console.log(variavel);



function soma(x, y) {
    let resultado = x + y;
    return resultado
};

console.log(soma(3, 6))


const raiz = function (n) {
    return n ** 0.5;
};

console.log(raiz(4));
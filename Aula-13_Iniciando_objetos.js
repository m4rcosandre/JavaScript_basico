function criarpessoa(nome, sobrenome, idade) {
    return {
        nome, sobrenome, idade
    };
};

const pessoa1 = criarpessoa('marcos', 'André', 24);
const pessoa2 = criarpessoa('Sandro', 'Aureliano', 52);
const pessoa3 = criarpessoa('Maria', 'Nailza', 50);
const pessoa4 = criarpessoa('Wadja', 'Feitosa', 26);
const pessoa5 = criarpessoa('Sonelly', 'Misia', 28);
const pessoa6 = criarpessoa('Allan', 'Cezar', 26);

console.log(pessoa1.nome, pessoa2.nome, pessoa3.nome);
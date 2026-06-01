Essa é uma das principais bases do JavaScript moderno! A diferença real entre var, let e const gira em torno de três conceitos fundamentais: Escopo, Redeclaração e Reatribuição.

Para entender fácil, pense nelas como três níveis de "regras" para criar caixas (variáveis) onde você guarda seus dados:

# 1. var (O modo antigo)
Antes do ES6 (versão de 2015 do JavaScript), só existia o var. Ele é muito "permissivo", o que costuma gerar bugs difíceis de encontrar.

Escopo de Função: Se você criar uma var dentro de uma função, ela só existe ali dentro. Porém, se criar dentro de um bloco (como um if ou um for), ela vaza para fora do bloco.

Permite redeclaração: Você pode declarar a mesma variável duas vezes no mesmo código sem o JavaScript reclamar.

Sofre Hoisting total: A variável é "elevada" ao topo do código e inicializada como undefined. Você consegue usar a variável antes mesmo da linha onde ela foi criada.


# 2. let (O padrão moderno para valores que mudam)
O let veio para corrigir os problemas de segurança do var.

Escopo de Bloco: A variável só existe dentro do bloco { } onde foi criada (seja um if, for, function, etc.). Ela não vaza.

NÃO permite redeclaração: Se você tentar criar outra variável com o mesmo nome no mesmo escopo, o código dá erro imediatamente.

Permite reatribuição: Você pode mudar o valor que está dentro dela quantas vezes quiser.


# 3. const (Para valores constantes)
O const funciona exatamente igual ao let em termos de escopo, mas adiciona uma trava de segurança no valor.

Escopo de Bloco: Fica trancada dentro do bloco { }.

NÃO permite redeclaração e NÃO permite reatribuição: Uma vez que você dá um valor para ela, esse valor não pode ser modificado diretamente.

Obrigatório inicializar: Você não pode apenas criar uma const, tem que passar o valor dela na mesma linha (ex: const pi = 3.14;).


// Função range que rece trẽs parametros: inicio, fim e step. Se função recebe apenas um parametro tratar como final
// Step é opcional
// Se start é maior que fim, deve retornar array decrescente
// Função deve retornar arr representando intervalo


function range(inicio, fim, step) {
    if (typeof step == 'undefined' && typeof fim == 'undefined') {
        fim = inicio;
        inicio = 1;
    }

    let arr = [];
    arr.push(inicio);
    let contador = inicio;

    step = typeof step == 'undefined' ? 1 : step;
    
    if (step < 0) {
        step *= -1;
    }

    if (inicio < fim) {
        while (contador < fim) {
            contador += step;
            arr.push(contador);
        }
    } else {
        while (contador > fim) {
            contador -= step;
            arr.push(contador);
        }
    }

    return arr;
}


console.log(range(4));
console.log(range(3, 7));
console.log(range(2, 10, 2));
console.log(range(10, 5));
console.log(range(12, -3, 3));

const pipe = (...fns) => x =>
  fns.reduce((resultado, fn) => fn(resultado), x);

const multiplicaPor = fator => valor => fator * valor;
const somaCom = fator => valor => fator + valor;
console.log(multiplicaPor(5)(4));
console.log(somaCom(5)(4));

// Pipeline:
const calcular = pipe(
    multiplicaPor(2),
    somaCom(5),
    multiplicaPor(3)
);

// Teste:
console.log(calcular(10)); // Esperado: (10 * 2 + 5) * 3 = 75

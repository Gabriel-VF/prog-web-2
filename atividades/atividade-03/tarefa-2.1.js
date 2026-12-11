/* Sua implementação aqui: */
const pipe = (...fns) => x =>
  fns.reduce((resultado, fn) => fn(resultado), x);
// reduce passa o resultado para próxima função

// Funções auxiliares (puras)
const toUpperCase = (str) => str.toUpperCase();
const removeSpaces = (str) => str.replace(/\s/g, '');
const addExclamation = (str) => `${str}!`;

// Pipeline:
const processaString = pipe(
    toUpperCase,
    removeSpaces,
    addExclamation
);

console.log(processaString("programacao funcional")); // Esperado: "PROGRAMACAOFUNCIONAL!"


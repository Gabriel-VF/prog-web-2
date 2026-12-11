// Função tradicional
const calculaImpostoTradicional = (taxa, valor) => valor * (1 + taxa);

// Sua implementação Curried aqui:
const calculaImposto = taxa => valor => valor * (1 + taxa);

// Teste:
const impostoICMS = calculaImposto(0.18); // Fixa a taxa de 18%
const impostoIPI = calculaImposto(0.05);  // Fixa a taxa de 5%

console.log(`Valor com ICMS: ${impostoICMS(100)}`); // Esperado: 118
console.log(`Valor com IPI: ${impostoIPI(100)}`);   // Esperado: 105

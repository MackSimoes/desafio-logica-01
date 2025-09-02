const { calcularDescontoCompra } = require('../src/calculoDesconto');

// 5% de desconto sobre 200
const valorFinal = calcularDescontoCompra(200, 5);

//valor esperado do desconto 190
console.log("O valor de compra final é: " + valorFinal);
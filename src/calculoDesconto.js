function calcularDescontoCompra(valorDeCompra, desconto) {
    const resultado = valorDeCompra - (valorDeCompra * desconto / 100);
    
    // retorna o resultado
    return resultado;
}

module.exports = {
    calcularDescontoCompra
}
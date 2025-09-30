function calcularTotal(precoUni, quant) {
    return precoUni * quant;
}

function aplicarDesconto(valorTotal) {
    if (valorTotal > 100) {
        return valorTotal * 0.9;
    } else {
        return valorTotal;
    }
}

function exibirResumo(valorTotal, valorComDesc) {
    console.log("valor total antes do desconto: R$ " + valorTotal.toFixed(2));
    console.log("valor final com desconto: R$ " + valorComDesc.toFixed(2));
}

let preco = parseFloat(prompt("Digite o preço da unidade do produto:"));
let quant = parseInt(prompt("Digite a quantidade comprada:"));

let valorTotal = calcularTotal(preco, quant);
let valorComDesc = aplicarDesconto(valorTotal);

exibirResumo(valorTotal, valorComDesc);

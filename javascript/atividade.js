//primeira entrega

let precoUnitario = 35;

let quantidadeComprada = 4;

console.log(precoUnitario);
console.log(quantidadeComprada);

let resultado = precoUnitario * quantidadeComprada;
console.log(resultado)

let desconto = 0;
if (resultado > 100){
    desconto = resultado * 0.10;
    
}
console.log("preço unitário: R$", precoUnitario);
console.log("Quantidade comprada:", quantidadeComprada);
console.log("resultado da compra: R$", resultado);
console.log("desconto aplicado: R$", desconto);
console.log("valor final: R$ ", resultado * 0.90);
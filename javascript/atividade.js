//primeira entrega

let precoUnitario = 35;

let quantidadeComprada = 4;

let resultado = precoUnitario * quantidadeComprada;

let desconto = 0;
if (resultado > 100){
    desconto = resultado * 0.10;
}
    

console.log("preço unitário: R$", precoUnitario );
console.log("Quantidade comprada:", quantidadeComprada);
console.log("resultado da compra: R$", resultado);
console.log("desconto aplicado: R$", desconto);


let frete = 0;

if (resultado > 150 ){
    frete = 0;
} else {
    frete = 15
}

let ValorFinal = resultado - desconto + frete;

console.log("Frete: R$", frete);
console.log("Valor final: R$", ValorFinal);


    
      



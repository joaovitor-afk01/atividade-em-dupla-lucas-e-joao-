let gasolina = parseFloat(prompt("Digite o preço da Gasolina"));
let alcool = parseFloat(prompt("Digite o preço do alcool"));
let resultado = parseFloat(gasolina - 0.70);
console.log(resultado)

if (gasolina < 0.70) {
    alert("Vale mais apena Gasolina");
    console.log("Valor menor");
}
else{
    alert("Valor maior");
    console.log("Valor maior");
}
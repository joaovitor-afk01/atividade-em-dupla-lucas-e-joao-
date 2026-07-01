let numPessoas = parseInt(prompt("Quantidade de pessoas"));
let valorCorrida = parseFloat(prompt("Valor da corrida"));
let multiplicador = parseFloat(prompt("Valor da tarifa dinamica"));

let resultado = valorCorrida * multiplicador;

if (multiplicador > 1) {
    alert("Tarifa acima do preço")
}
alert(`Cada pessoa vai pagar ${resultado / numPessoas} `);
let valorTotal = parseFloat(prompt("Valor da conta"));
let numPessoas = parseInt(prompt("Número de pessoas"));
let taxa_servico = prompt("Vai pagar a taxa de serviço, Digite sim ou não");

if (taxa_servico === "sim") {
    alert("será cobrado 10%")
    taxa_servico = 0.10;
}
else if (taxa_servico === "nao") {
    alert("Não pagará taxa de serviço")
}

let resultado = (valorTotal * taxa_servico)  / numPessoas;
alert(resultado);
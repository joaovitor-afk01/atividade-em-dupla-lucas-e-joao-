let ultimo_digito = parseInt(prompt("digite o ultimo digito da placa"));
let dia_da_semana = prompt("Digite o dia semana");

if ((ultimo_digito === 9 | 0) && (dia_da_semana === "sexta")) {
    console.log("Não pode circular");
}
else if ((ultimo_digito === 7 | 8) && (dia_da_semana === "quinta")) {
    console.log("Não pode circular");
}
else if ((ultimo_digito === 5 | 6) && (dia_da_semana === "quarta")) {
    console.log("Não pode circular");
}
else if ((ultimo_digito === 3 | 4) && (dia_da_semana === "terça")) {
    console.log("Não pode circular");
}
else if ((ultimo_digito === 1 | 2) && (dia_da_semana === "segunda")) {
    console.log("Não pode circular");
}
else{console.log("Pode Circular")}

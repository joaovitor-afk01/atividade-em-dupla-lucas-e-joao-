let idade = parseInt(prompt("Digite sua Idade"));
if (idade < 18 ) {
alert("Menor de idade nao entra");    
}
else if (idade <= 19) {
    alert("Entra, so que pagara inteira R$ 40,00")
}
else if (idade > 19) {
    alert("Entra, pagara meia R$ 20.00")
}
const artista = ["ines brasil", "grechen", "andressa urach", "valesca popozuda", "mc mirella", "anitta"]

for (let i =0; i < artista.length, i++){
    document.getElementById("lista1").innerHTML += "<li>" + artista[i] + "</li>";
}
let i =0;
while (i <artista.length){
    document.getElementById("lista2").innerHTML += "<li>" + artista[i] + "</li>";
    j++;
} while(j < artista.length);

artista.forEach(function(artista)) {
    document.getElementById("lista4").innerHTML += "<li>" + artista + "</li>";
}

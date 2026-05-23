function rankeadas(vitorias, derrotas) {
    var saldo = vitorias - derrotas 
    var nivel = " "

if (vitorias < 10) {
    nivel = "Ferro" 
} else if (vitorias <= 20) {
    nivel = "Bronze"
} else if (vitorias <= 50) {
    nivel = "Prata"
} else if (vitorias <= 80) {
    nivel = "Ouro"
} else if (vitorias <= 90) {
    nivel = "Diamante"
} else if (vitorias <= 100) {
    nivel = "Lendário"
} else {
    nivel = "Imortal"
} 
    console.log("O herói tem de saldo de " + saldo + " e está no nível " + nivel)

}

for (var i = 1; i <= 1; i++) {

    rankeadas(50, 20)

}

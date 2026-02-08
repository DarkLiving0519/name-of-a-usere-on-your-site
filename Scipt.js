var chiaveMemoria = "nomeUtenteSalvato";
var nomeUtente = localStorage.getItem(chiaveMemoria);
if (nomeUtente) {
    document.getElementById("titolo").innerHTML = "Bentornato " + nomeUtente;
} else {
    alert("Benvenuto nel mio sito");
    nomeUtente = window.prompt("Come ti chiami?");
    if (nomeUtente != null && nomeUtente != "") {
        localStorage.setItem(chiaveMemoria, nomeUtente);
        document.getElementById("titolo").innerHTML = "Benvenuto " + nomeUtente;
    }
}
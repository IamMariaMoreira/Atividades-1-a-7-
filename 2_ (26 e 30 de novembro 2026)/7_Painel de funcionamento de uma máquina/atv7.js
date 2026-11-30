const status = document.querySelector("#status");
const indicador = document.querySelector("#indicador");
const ligar = document.querySelector("#ligar");
const desligar = document.querySelector("#desligar");
const alternar = document.querySelector("#alternar");

let maquinaLigada = false;

function ligarMaquina() {
    indicador.style.backgroundColor = "green";
    status.textContent = "MÁQUINA LIGADA";

    maquinaLigada = true;
}

function desligarMaquina() {
    indicador.style.backgroundColor = "red";
    status.textContent = "MÁQUINA DESLIGADA";

    maquinaLigada = false;
}

function alternarMaquina() {
    if (maquinaLigada === false) {
        ligarMaquina();
    } else {
        desligarMaquina();
    }
}

ligar.addEventListener("click", ligarMaquina);
desligar.addEventListener("click", desligarMaquina);
alternar.addEventListener("click", alternarMaquina);
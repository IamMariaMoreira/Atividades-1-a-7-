const vermelho = document.querySelector("#vermelho");
const verde = document.querySelector("#verde");

let vermelhoInvertido = false;
let verdeInvertido = false;

function trocarVermelho() {
    if (vermelhoInvertido === false) {
        vermelho.style.backgroundColor = "white";
        vermelho.style.color = "red";

        vermelhoInvertido = true;
    } else {
        vermelho.style.backgroundColor = "red";
        vermelho.style.color = "white";

        vermelhoInvertido = false;
    }
}

function trocarVerde() {
    if (verdeInvertido === false) {
        verde.style.backgroundColor = "white";
        verde.style.color = "green";

        verdeInvertido = true;
    } else {
        verde.style.backgroundColor = "green";
        verde.style.color = "white";

        verdeInvertido = false;
    }
}

vermelho.addEventListener("click", trocarVermelho);
verde.addEventListener("click", trocarVerde);
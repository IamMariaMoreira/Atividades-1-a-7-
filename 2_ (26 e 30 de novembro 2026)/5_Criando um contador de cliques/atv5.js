const numero = document.querySelector("#numero");
const adicionar = document.querySelector("#adicionar");
const zerar = document.querySelector("#zerar");

let contador = 0;

function adicionarClique() {
    contador++;
    numero.textContent = contador;
}

function zerarContador() {
    contador = 0;
    numero.textContent = contador;
}

adicionar.addEventListener("click", adicionarClique);
zerar.addEventListener("click", zerarContador);
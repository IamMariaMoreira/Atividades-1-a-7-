const caixa = document.querySelector("#caixa");
const status = document.querySelector("#status");
const botaoazul = document.querySelector("#azul");
const botaoverde = document.querySelector("#verde");
const botaovermelho = document.querySelector("#vermelho");
const botaoresetar = document.querySelector("#resetar");

function TornarAzul() {
    caixa.style.backgroundColor = "rgb(113, 180, 211)",
    status.textContent = "Cor selecionada: Azul";
}

function TornarVerde() {
    caixa.style.backgroundColor = "rgb(82, 250, 82)",
        status.textContent = "Cor selecionada: Amarelo";
}

function TornarVermelho() {
    caixa.style.backgroundColor = "rgb(241, 27, 27)",
        status.textContent = "Cor selecionada: Vermelho";
}

function Resetar() {
    caixa.style.backgroundColor = " gray",



        status.textContent = "Nenhuma cor selecionada";
}

botaoazul.addEventListener("click", TornarAzul)
botaoverde.addEventListener("click", TornarVerde)
botaovermelho.addEventListener("click", TornarVermelho)
botaoresetar.addEventListener("click", Resetar);

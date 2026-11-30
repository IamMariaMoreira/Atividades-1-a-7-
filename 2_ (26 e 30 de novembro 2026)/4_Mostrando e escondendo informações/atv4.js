const mensagem = document.querySelector("#mensagem");
const alternar = document.querySelector("#alternar");

let visivel = true;

function alternarMensagem() {
    if (visivel === true) {
        mensagem.style.display = "none";
        alternar.textContent = "Mostrar";

        visivel = false;
    } else {
        mensagem.style.display = "block";
        alternar.textContent = "Esconder";

        visivel = true;
    }
}

alternar.addEventListener("click", alternarMensagem);
const campoNome = document.getElementById("nome");
const botao = document.getElementById("mostrar");
const mensagem = document.getElementById("mensagem");
const botaoResetar = document.getElementById("resetar");

function mostrarMensagem() {
    const nome = campoNome.value;

    if (nome === "") {
        mensagem.textContent = "Digite um nome!";
}
    else {
        mensagem.textContent = "Aluno:" + nome;
    }
}

function limparMensagem() {
    campoNome.value = "";
    mensagem.textContent = "";
}

botao.addEventListener("click", mostrarMensagem)
botaoResetar.addEventListener("click", limparMensagem);
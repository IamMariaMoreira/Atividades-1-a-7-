const titulo = document.querySelector("#titulo")
const botao = document.querySelector("#botao")


function Alterartitulo() {
    titulo.textContent = "Estou aprendendo DOM!"
}
botao.addEventListener("click", Alterartitulo)
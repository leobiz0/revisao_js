let titulo = document.querySelector("h1")
let i = false

function alterarTitulo() {

    i = !i

    if (i === true){
        titulo.innerText = "Outro Titulo"
    } else {
        titulo.innerText = "Titulo"
    }
}

const botao = document.querySelector("button")
botao.addEventListener("click", alterarTitulo)
let historico = [];

const historicoSalvo = localStorage.getItem("historico");

if (historicoSalvo) {
    historico = JSON.parse(historicoSalvo);
}

document.getElementById ("mostrarHistorico").addEventListener("click",ToggleHistorico)

document.querySelectorAll(".dado-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        const dado = parseInt(btn.getAttribute("data-lados"))
        const quantidade = parseInt(document.getElementById("quantidade").value)
        rolarDadosDireto (dado, quantidade)
    })
})



function rolarDadosDireto (dado, quantidade){

if (somAtivado) {
    document.getElementById("roll").play();
}

    const valorMaximo = dado
    const valorMinimo = 1

    let valor = 0
    let numeros = [];

    
    for(let i=0;i<quantidade;i=i+1){

        let aleatorio=rolagem (1,dado)
        valor=soma(aleatorio,valor);
        numeros.push(aleatorio);
        
    }
        
    const critico = numeros.filter(n => n === valorMaximo);
    const erro = numeros.filter(n => n === valorMinimo);

    historico.push({
        dados: numeros.join(", "),
        total: valor,
        critico: critico.length,
        erro: erro.length
    })
        
    localStorage.setItem("historico", JSON.stringify(historico))
    document.getElementById("numeros").textContent = numeros.join(", ")
    document.getElementById("resultado").textContent = valor
    document.getElementById("critico").textContent = `Voce critou ${critico.length} vez(es)`;
    document.getElementById("erro").textContent = `E teve ${erro.length} erro(s) critico(s)`;
    
    if (document.getElementById("historicoContainer").style.display === "block") {
        exibirHistorico()
    }

}
function rolagem(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
function soma(valor1,valor2) {
    return valor1+valor2
}
function ToggleHistorico(){
    const container = document.getElementById("historicoContainer");
    const botao = document.getElementById("mostrarHistorico")

    if (container.style.display === "none"){
        exibirHistorico();
        container.style.display = "block";
        botao.textContent = "ocultar historico"
        localStorage.setItem("historicoVisivel", true)
    }   else {
        container.style.display = "none";
        botao.textContent = "mostrar histórico"
        localStorage.setItem("historicoVisivel", false)
    }
}
function limparHistorico() {
    historico = []
    localStorage.removeItem("historico")
    document.getElementById("historico").innerHTML = "";
}

document.getElementById("limparHistorico").addEventListener("click", limparHistorico)

function exibirHistorico (){
    const historicoDiv = document.getElementById("historico");
    historicoDiv.innerHTML = "";

    historico.forEach ((item, index) => {
        historicoDiv.innerHTML += `
            <div>
                <h3>rolagem ${index + 1}</h3>
                <p><strong>Numeros gerados:</strong> ${item.dados}</p>
                <p><strong>Total:</strong> ${item.total}</p>
                <p><strong>Criticos</strong> ${item.critico}</p>
                <p><strong>Erros Criticos</strong> ${item.erro}</p>
                <hr>
            </div>
        `;
    } )
}

let somAtivado = localStorage.getItem("somAtivado") !== "false"

const qntSalva = localStorage.getItem("quantidade")
if (qntSalva) {
    document.getElementById("quantidade").value = qntSalva
}

const btnSom = document.getElementById("comSom")
const iconeSom = document.getElementById("semSom")
btnSom.textContent = `${somAtivado? "🔊" : "🔇"}`

btnSom.addEventListener("click", () => {
    somAtivado = !somAtivado
    localStorage.setItem("somAtivado", somAtivado)
    btnSom.textContent = `${somAtivado? "🔊" : "🔇"}`
})


const atalhos = {
    "Digit1": 4,
    "Digit2": 6,
    "Digit3": 8,
    "Digit4": 10,
    "Digit5": 12,
    "Digit6": 20,
    "Digit7": 100
}

document.addEventListener("keydown", (e) =>{
    if (e.shiftKey && atalhos[e.code]) {
        e.preventDefault()
        const quantidade = parseInt(document.getElementById("quantidade").value) || 1
        rolarDadosDireto (atalhos[e.code], quantidade)
    }
})

document.getElementById("mostrarOpcoes").addEventListener("click", () => {
    const opcoes = document.getElementById("opcoes")
    if (opcoes.style.display === "none" || opcoes.style.display === "") {
        opcoes.style.display = "block"
    } else {
        opcoes.style.display = "none"
    }
})

const alterarTema = document.getElementById("alterarTema")
const tema = localStorage.getItem("tema")
const historicoVisivel = localStorage.getItem("historicoVisivel") === "true"

if (historicoVisivel) {
    document.getElementById("historicoContainer").style.display = "block"
    document.getElementById("mostrarHistorico").textContent = "ocultar historico"
    exibirHistorico()
}


if (tema === "claro") {
    document.body.classList.add("claro")
    alterarTema.textContent = ("Tema claro")
}

alterarTema.addEventListener("click", () => {
    document.body.classList.toggle("claro")
    const temaAtual = document.body.classList.contains("claro") ? "claro" : "escuro"
    localStorage.setItem("tema", temaAtual)
    alterarTema.textContent = temaAtual === "claro" ? "tema claro" : "tema escuro";
})

document.getElementById("quantidade").addEventListener("input", (e) => {
    localStorage.setitem("quantidade", e.target.value)
})
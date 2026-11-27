const botao = document.getElementById("click", function (){
    document.getElementById("solucao"). scrollIntoView({
        behavior: "smooth"
    });
} );

const botaoAlertas = document.getElementById("botaoAlertas");
const alertas = document.getElementById("alertas");

botaoAlertas.addEventListener("click", function(){
    if(alertas.style.display === "block") {
        alertas.style.display = "none";
        botaoAlertas.textContent = "ver alertas";
    } else {
        alertas.style.display = "block";
        botaoAlertas.textContent = "Ocultar alertas";
    }
});


var botaoProdutos = document.getElementById("botaoProdutos");
var porto = document.getElementById("porto");
var resultado = document.getElementById("resultado");

botaoProdutos.addEventListener("click", function() {
    var cidade = porto.value;

    if(cidade == "atenas") {
        resultado.textContent = "Azeite, cerâmica e vinho";
    } else if(cidade == "corinto") {
        resultado.textContent = "Trigo, tecidos e pão";
    } else if(cidade == "rodes") {
        resultado.textContent = "Mel, madeira e azeite";
    }
    
});
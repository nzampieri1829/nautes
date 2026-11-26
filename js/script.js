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
})
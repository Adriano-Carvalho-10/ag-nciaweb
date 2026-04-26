// =====================================
// AULA 2 – EVENTOS
// =====================================
let botaoWhats = document.querySelector(".btn-whatsapp");
let servicos = document.querySelectorAll(".servico");
console.log("Lista de Serviços:", servicos);
console.log("Primeiro Serviço:", servicos[0]);
console.log("Segundo Serviço:", servicos[1]);
//  function mostrarMensagem(){
//      alert("Você clicou em um serviço!");
//  }
// let primeiroServico = document.querySelector(".servico");
// primeiroServico.addEventListener("click", mostrarMensagem);

// botaoWhats.addEventListener("click", function (e){
//     e.preventDefault();
//     alert("Você será redirecionado para o whatsapp!");
//     window.open("https://wa.me/5589988029771", "_blank");
// });

// servicos[0].addEventListener("click", function(){
//     alert("Clicou no primeiro serviço");
// });
// servicos[1].addEventListener("click", function(){
//     alert("Clicou no segundo serviço");
// });

servicos.forEach(function (servico){
    servico.addEventListener("click", function() {
        let tituloServico = servico.querySelector("h3").innerText;
        alert("Clicou em: " + tituloServico);
    });
});

servicos.forEach(function(servico){
    servico.addEventListener("mouseenter", function(){
        servico.style.background = "blue"
    });

    servico.addEventListener("mouseleave", function(){
        servico.style.background = "#e6e6e6"
    });

});











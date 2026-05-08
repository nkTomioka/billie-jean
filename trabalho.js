const botoes = document.querySelectorAll(".botao");

botoes.forEach((button)=>{
    button.addEventListener("click", () => {
        alert("Mais informações em breve!");
    });
});